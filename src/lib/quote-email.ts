import { profile } from "@/data/profile";

export type QuoteEmailPayload = {
  id: string;
  firstName: string | null;
  projectTypeLabel: string;
  projectDescription: string;
  deadlineLabel: string;
  budgetLabel: string | null;
  currency: "EUR" | "USD";
  contactMethod: "whatsapp" | "email";
  email: string | null;
  phone: string | null;
  countryCode: string | null;
  sourcePage: string | null;
  relatedProject: string | null;
  relatedService: string | null;
  createdAt: Date;
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDateFr(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Paris",
  }).format(date);
}

export function buildOwnerNotificationEmail(data: QuoteEmailPayload) {
  const displayName = data.firstName?.trim() || "Prospect";
  const subject = `Nouvelle demande de devis — ${data.projectTypeLabel} — ${displayName}`;

  const rawWhatsappDigits =
    data.contactMethod === "whatsapp" && data.phone
      ? `${data.countryCode ?? ""}${data.phone}`.replace(/\D/g, "")
      : "";

  const whatsappPrefill = data.firstName?.trim()
    ? `Bonjour ${data.firstName.trim()}, c'est Arnold Mubuanga. J'ai bien reçu votre demande concernant votre projet et je souhaitais échanger avec vous à ce sujet.`
    : `Bonjour, c'est Arnold Mubuanga. J'ai bien reçu votre demande concernant votre projet et je souhaitais échanger avec vous à ce sujet.`;

  const whatsappHref = rawWhatsappDigits
    ? `https://wa.me/${rawWhatsappDigits}?text=${encodeURIComponent(whatsappPrefill)}`
    : null;

  const emailReplyHref =
    data.contactMethod === "email" && data.email
      ? `mailto:${data.email}?subject=${encodeURIComponent(`Re: Votre projet — ${data.projectTypeLabel}`)}&body=${encodeURIComponent(whatsappPrefill)}`
      : null;

  const contactDisplay =
    data.contactMethod === "whatsapp"
      ? `${data.countryCode ?? ""} ${data.phone ?? ""}`.trim()
      : data.email ?? "Non renseigné";

  const actionUrl = data.contactMethod === "whatsapp" ? whatsappHref : emailReplyHref;
  const actionLabel =
    data.contactMethod === "whatsapp"
      ? "Ouvrir la conversation WhatsApp"
      : "Répondre directement par email";

  const rows: [string, string][] = [
    ["Prénom", displayName],
    ["Type de projet", data.projectTypeLabel],
    ["Délai souhaité", data.deadlineLabel],
    ["Budget envisagé", data.budgetLabel ? `${data.budgetLabel} (${data.currency})` : "Non précisé"],
    ["Moyen de contact", data.contactMethod === "whatsapp" ? "WhatsApp" : "E-mail"],
    ["Coordonnée", contactDisplay],
    ...(data.relatedProject ? [["Projet source", data.relatedProject] as [string, string]] : []),
    ...(data.relatedService ? [["Expertise associée", data.relatedService] as [string, string]] : []),
    ...(data.sourcePage ? [["Page d'origine", data.sourcePage] as [string, string]] : []),
    ["Date de la demande", formatDateFr(data.createdAt)],
    ["Référence", data.id],
  ];

  const html = `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F7F7F5;color:#101010;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#FFFFFF;border:1px solid #E4E4E2;">
          <tr>
            <td style="padding:28px 32px;border-bottom:1px solid #E4E4E2;background:#0071E3;border-radius:980px;color:#FFFFFF;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#FF4D24;">Nouvelle demande de devis</p>
              <h1 style="margin:0;font-size:22px;font-weight:600;line-height:1.25;">${escapeHtml(data.projectTypeLabel)} — ${escapeHtml(displayName)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#737373;">Description du besoin</p>
              <div style="margin:0 0 24px;padding:16px;background:#F7F7F5;border-left:2px solid #FF4D24;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.projectDescription)}</div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                ${rows
                  .map(
                    ([k, v]) => `
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #E4E4E2;font-size:13px;color:#737373;width:38%;vertical-align:top;">${escapeHtml(k)}</td>
                    <td style="padding:10px 0;border-bottom:1px solid #E4E4E2;font-size:14px;color:#101010;font-weight:500;">${escapeHtml(v)}</td>
                  </tr>`,
                  )
                  .join("")}
              </table>

              ${
                actionUrl
                  ? `<div style="margin-top:28px;">
                      <a href="${escapeHtml(actionUrl)}" style="display:inline-block;padding:14px 22px;background:#0071E3;border-radius:980px;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:500;">${escapeHtml(actionLabel)}</a>
                    </div>`
                  : ""
              }
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;border-top:1px solid #E4E4E2;font-size:12px;color:#737373;">
              mubuanga.com — Notification automatique
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    subject,
    "=".repeat(subject.length),
    "",
    `Description :`,
    data.projectDescription,
    "",
    ...rows.map(([k, v]) => `${k} : ${v}`),
    ...(actionUrl ? ["", `Action rapide : ${actionUrl}`] : []),
  ].join("\n");

  return { subject, html, text };
}

export function buildProspectAckEmail(data: QuoteEmailPayload) {
  const greeting = data.firstName?.trim() ? `Bonjour ${data.firstName.trim()},` : "Bonjour,";
  const subject = `Votre demande de projet a bien été reçue — Arnold Mubuanga`;

  const html = `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F7F7F5;color:#101010;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#FFFFFF;border:1px solid #E4E4E2;">
          <tr>
            <td style="padding:28px 32px;border-bottom:1px solid #E4E4E2;">
              <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#FF4D24;">Accusé de réception</p>
              <h1 style="margin:0;font-size:22px;font-weight:600;color:#101010;">Merci pour votre confiance.</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;font-size:15px;line-height:1.65;color:#101010;">
              <p style="margin:0 0 16px;">${escapeHtml(greeting)}</p>
              <p style="margin:0 0 16px;">J'ai bien reçu votre demande concernant votre projet (<strong>${escapeHtml(data.projectTypeLabel)}</strong>). Je vais l'étudier personnellement et revenir vers vous par e-mail sous 48 heures.</p>
              <p style="margin:0 0 24px;color:#737373;font-size:14px;">Si vous souhaitez ajouter une précision ou échanger directement, vous pouvez répondre à cet e-mail ou me contacter sur WhatsApp.</p>
              <a href="${escapeHtml(profile.whatsappUrl)}" style="display:inline-block;padding:12px 20px;background:#0071E3;border-radius:980px;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:500;">Échanger sur WhatsApp</a>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;border-top:1px solid #E4E4E2;font-size:12px;color:#737373;">
              Arnold Mubuanga Yate — Bruxelles, Lille, Kinshasa — mubuanga.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    greeting,
    "",
    `J'ai bien reçu votre demande concernant votre projet (${data.projectTypeLabel}).`,
    "Je vais l'étudier personnellement et revenir vers vous par e-mail sous 48 heures.",
    "",
    `WhatsApp : ${profile.whatsappUrl}`,
    `Arnold Mubuanga Yate — mubuanga.com`,
  ].join("\n");

  return { subject, html, text };
}
