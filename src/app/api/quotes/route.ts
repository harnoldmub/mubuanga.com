import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { profile } from "@/data/profile";
import { BUDGET_RANGES, DEADLINES, PROJECT_TYPES } from "@/data/quote-config";
import { ensureQuoteRequestsTable } from "@/db";
import { quoteRequests } from "@/db/schema";
import { buildOwnerNotificationEmail, buildProspectAckEmail } from "@/lib/quote-email";

// Simple in-memory rate limiter (5 requests / 10 min per IP) to prevent double-submit or spam bursts.
const rateBucket = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (rateBucket.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX) return false;
  prev.push(now);
  rateBucket.set(ip, prev);
  return true;
}

const QuoteRequestSchema = z
  .object({
    firstName: z.string().trim().max(80).optional().nullable(),
    projectType: z.string().trim().min(1, "Le type de projet est requis."),
    projectDescription: z
      .string()
      .trim()
      .min(10, "Merci de décrire brièvement votre projet (10 caractères minimum).")
      .max(4000, "La description est trop longue (4 000 caractères max)."),
    deadline: z.string().trim().min(1, "Le délai est requis."),
    budgetRange: z.string().trim().optional().nullable(),
    currency: z.enum(["EUR", "USD"]).default("EUR"),
    contactMethod: z.enum(["whatsapp", "email"]),
    email: z.string().trim().email("Adresse e-mail invalide.").optional().nullable().or(z.literal("")),
    phone: z.string().trim().max(32).optional().nullable(),
    countryCode: z.string().trim().max(8).optional().nullable(),
    sourcePage: z.string().trim().max(255).optional().nullable(),
    relatedProject: z.string().trim().max(120).optional().nullable(),
    relatedService: z.string().trim().max(120).optional().nullable(),
    // Honeypot anti-spam (doit rester vide)
    website: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.contactMethod === "email") {
      if (!val.email || !z.string().email().safeParse(val.email).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["email"],
          message: "Merci d'indiquer une adresse e-mail valide.",
        });
      }
    } else if (val.contactMethod === "whatsapp") {
      const digits = (val.phone ?? "").replace(/\D/g, "");
      if (digits.length < 6 || digits.length > 15) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phone"],
          message: "Merci d'indiquer un numéro WhatsApp valide.",
        });
      }
      if (!val.countryCode || !/^\+\d{1,4}$/.test(val.countryCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["countryCode"],
          message: "Indicatif pays invalide.",
        });
      }
    }
  });

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Trop de tentatives récentes. Merci de patienter quelques minutes." },
        { status: 429 },
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
    }

    const parsed = QuoteRequestSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Certains champs sont invalides.", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    const input = parsed.data;

    // Antispam honeypot: silent reject with 400? Better: reject cleanly without DB insert.
    if (input.website && input.website.trim().length > 0) {
      return NextResponse.json({ error: "Requête rejetée." }, { status: 400 });
    }

    const projectTypeObj = PROJECT_TYPES.find((p) => p.id === input.projectType || p.label === input.projectType);
    const projectTypeLabel = projectTypeObj?.label ?? input.projectType;

    const deadlineObj = DEADLINES.find((d) => d.id === input.deadline || d.label === input.deadline);
    const deadlineLabel = deadlineObj?.label ?? input.deadline;

    const budgetObj = input.budgetRange
      ? BUDGET_RANGES[input.currency].find((b) => b.id === input.budgetRange || b.label === input.budgetRange)
      : undefined;
    const budgetLabel = budgetObj?.label ?? input.budgetRange ?? null;

    // 1. Persistence obligatoire en base PostgreSQL / Neon
    const db = await ensureQuoteRequestsTable();
    if (!db) {
      return NextResponse.json(
        {
          error:
            "Le service d'enregistrement des demandes n'est pas configuré sur cet environnement (DATABASE_URL manquante). Vous pouvez me contacter directement par WhatsApp ou par e-mail.",
        },
        { status: 503 },
      );
    }

    const cleanPhone =
      input.contactMethod === "whatsapp" && input.phone
        ? input.phone.replace(/[^\d\s+.-]/g, "").trim()
        : null;

    const [inserted] = await db
      .insert(quoteRequests)
      .values({
        firstName: input.firstName || null,
        projectType: projectTypeLabel,
        projectDescription: input.projectDescription,
        deadline: deadlineLabel,
        budgetRange: budgetLabel,
        currency: input.currency,
        contactMethod: input.contactMethod,
        email: input.contactMethod === "email" ? input.email || null : null,
        phone: cleanPhone,
        countryCode: input.contactMethod === "whatsapp" ? input.countryCode || null : null,
        sourcePage: input.sourcePage || null,
        relatedProject: input.relatedProject || null,
        relatedService: input.relatedService || null,
        status: "Nouveau",
      })
      .returning();

    const emailPayload = {
      id: inserted.id,
      firstName: inserted.firstName,
      projectTypeLabel,
      projectDescription: inserted.projectDescription,
      deadlineLabel,
      budgetLabel,
      currency: input.currency,
      contactMethod: input.contactMethod,
      email: inserted.email,
      phone: inserted.phone,
      countryCode: inserted.countryCode,
      sourcePage: inserted.sourcePage,
      relatedProject: inserted.relatedProject,
      relatedService: inserted.relatedService,
      createdAt: inserted.createdAt,
    };

    // 2. Notification email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resend = new Resend(resendKey);
      const fromAddress = process.env.RESEND_FROM_EMAIL || `Arnold Mubuanga <${profile.email}>`;
      const recipientEmail = process.env.QUOTE_RECIPIENT_EMAIL || profile.email;

      const ownerMail = buildOwnerNotificationEmail(emailPayload);
      const ownerResult = await resend.emails.send({
        from: fromAddress,
        to: [recipientEmail],
        replyTo: inserted.email || undefined,
        subject: ownerMail.subject,
        html: ownerMail.html,
        text: ownerMail.text,
      });

      if (ownerResult.error) {
        console.error("[quote] Resend owner notification error:", ownerResult.error);
      }

      if (input.contactMethod === "email" && inserted.email) {
        const ackMail = buildProspectAckEmail(emailPayload);
        const ackResult = await resend.emails.send({
          from: fromAddress,
          to: [inserted.email],
          replyTo: recipientEmail,
          subject: ackMail.subject,
          html: ackMail.html,
          text: ackMail.text,
        });
        if (ackResult.error) {
          console.error("[quote] Resend prospect ack error:", ackResult.error);
        }
      }
    } else {
      console.warn("[quote] RESEND_API_KEY non définie — demande enregistrée en base sans envoi d'e-mail.");
    }

    // 3. Webhook n8n optionnel (non bloquant)
    const n8nUrl = process.env.N8N_WEBHOOK_URL;
    if (n8nUrl) {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (process.env.N8N_WEBHOOK_SECRET) {
        headers["x-webhook-secret"] = process.env.N8N_WEBHOOK_SECRET;
      }
      fetch(n8nUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          event: "quote.created",
          quote: emailPayload,
        }),
      }).catch((err) => {
        console.error("[quote] n8n webhook failed:", err);
      });
    }

    return NextResponse.json(
      {
        ok: true,
        id: inserted.id,
        contactMethod: inserted.contactMethod,
        firstName: inserted.firstName,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("[quote] Unexpected server error:", err);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de l'enregistrement de votre demande. Merci de réessayer ou de me contacter via WhatsApp.",
      },
      { status: 500 },
    );
  }
}
