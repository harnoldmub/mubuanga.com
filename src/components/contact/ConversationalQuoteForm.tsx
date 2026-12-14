"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/ui/Icons";
import { profile } from "@/data/profile";
import { getProject } from "@/data/projects";
import {
  BUDGET_RANGES,
  COUNTRIES,
  DEADLINES,
  PROJECT_TYPES,
  SERVICE_TO_PROJECT_TYPE,
  type Currency,
} from "@/data/quote-config";
import { trackEvent } from "@/lib/analytics";

type ContactMethod = "whatsapp" | "email";

type DraftState = {
  step: number;
  projectType: string;
  projectDescription: string;
  deadline: string;
  currency: Currency;
  budgetRange: string;
  firstName: string;
  contactMethod: ContactMethod | "";
  countryCode: string;
  countryIso: string;
  phone: string;
  email: string;
};

const DRAFT_KEY = "amy_quote_draft_v1";
const TOTAL_STEPS = 6;

const INITIAL_DRAFT: DraftState = {
  step: 1,
  projectType: "",
  projectDescription: "",
  deadline: "",
  currency: "EUR",
  budgetRange: "",
  firstName: "",
  contactMethod: "",
  countryCode: "+33",
  countryIso: "FR",
  phone: "",
  email: "",
};

function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 15);
  return digits.replace(/(\d{2})(?=\d)/g, "$1 ").trim();
}

function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function isValidPhone(val: string): boolean {
  const digits = val.replace(/\D/g, "");
  return digits.length >= 6 && digits.length <= 15;
}

export default function ConversationalQuoteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const relatedProjectSlug = searchParams.get("project") || "";
  const relatedServiceSlug = searchParams.get("service") || "";
  const relatedProjectObj = useMemo(
    () => (relatedProjectSlug ? getProject(relatedProjectSlug) : undefined),
    [relatedProjectSlug],
  );

  const [draft, setDraft] = useState<DraftState>(INITIAL_DRAFT);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    firstName: string | null;
    contactMethod: ContactMethod;
  } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const submittedRef = useRef(false);

  // Restore draft + apply ?service= preselection
  useEffect(() => {
    let next = { ...INITIAL_DRAFT };
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DraftState>;
        next = { ...next, ...parsed };
      }
    } catch {}

    if (relatedServiceSlug && SERVICE_TO_PROJECT_TYPE[relatedServiceSlug]) {
      next.projectType = SERVICE_TO_PROJECT_TYPE[relatedServiceSlug];
    }

    setDraft(next);
    setHydrated(true);
    trackEvent("form_start", {
      relatedProject: relatedProjectSlug || undefined,
      relatedService: relatedServiceSlug || undefined,
    });
  }, [relatedServiceSlug, relatedProjectSlug]);

  // Persist draft in sessionStorage
  useEffect(() => {
    if (!hydrated || submittedResult) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {}
  }, [draft, hydrated, submittedResult]);

  // Track abandon on unmount if not submitted
  useEffect(() => {
    return () => {
      if (!submittedRef.current) {
        trackEvent("form_abandon", { step: draft.step });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-focus active field on step change
  useEffect(() => {
    if (!hydrated || submittedResult) return;
    const t = window.setTimeout(() => {
      if (draft.step === 2) textareaRef.current?.focus();
      if (draft.step === 5) firstNameRef.current?.focus();
      if (draft.step === 6 && draft.contactMethod === "email") emailRef.current?.focus();
      if (draft.step === 6 && draft.contactMethod === "whatsapp") phoneRef.current?.focus();
    }, 180);
    return () => window.clearTimeout(t);
  }, [draft.step, draft.contactMethod, hydrated, submittedResult]);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(120, Math.min(320, el.scrollHeight))}px`;
  }, [draft.projectDescription, draft.step]);

  const goToStep = useCallback((nextStep: number) => {
    setErrorMsg("");
    setDraft((prev) => {
      setDirection(nextStep >= prev.step ? 1 : -1);
      return { ...prev, step: nextStep };
    });
    trackEvent("form_step", { step: nextStep });
  }, []);

  const handleBack = useCallback(() => {
    if (draft.step > 1) {
      goToStep(draft.step - 1);
    } else {
      router.back();
    }
  }, [draft.step, goToStep, router]);

  const selectedProjectType = useMemo(
    () => PROJECT_TYPES.find((p) => p.id === draft.projectType),
    [draft.projectType],
  );

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.iso.toLowerCase().includes(q),
    );
  }, [countrySearch]);

  const submitForm = useCallback(async () => {
    if (submitting) return;
    setErrorMsg("");

    if (!draft.contactMethod) {
      setErrorMsg("Choisissez un moyen de contact (WhatsApp ou E-mail).");
      return;
    }
    if (draft.contactMethod === "email" && !isValidEmail(draft.email)) {
      setErrorMsg("Merci d'indiquer une adresse e-mail valide.");
      return;
    }
    if (draft.contactMethod === "whatsapp" && !isValidPhone(draft.phone)) {
      setErrorMsg("Merci d'indiquer un numéro WhatsApp valide.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: draft.firstName.trim() || null,
          projectType: draft.projectType,
          projectDescription: draft.projectDescription.trim(),
          deadline: draft.deadline,
          budgetRange: draft.budgetRange || null,
          currency: draft.currency,
          contactMethod: draft.contactMethod,
          email: draft.contactMethod === "email" ? draft.email.trim() : null,
          phone: draft.contactMethod === "whatsapp" ? draft.phone.trim() : null,
          countryCode: draft.contactMethod === "whatsapp" ? draft.countryCode : null,
          sourcePage: typeof window !== "undefined" ? window.location.pathname + window.location.search : "/contact",
          relatedProject: relatedProjectObj?.name || relatedProjectSlug || null,
          relatedService: relatedServiceSlug || null,
          website: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            "Impossible d'enregistrer votre demande pour le moment. Merci de réessayer.",
        );
        setSubmitting(false);
        return;
      }

      submittedRef.current = true;
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {}
      trackEvent("form_submit", {
        projectType: draft.projectType,
        contactMethod: draft.contactMethod,
        currency: draft.currency,
      });
      setSubmittedResult({
        firstName: draft.firstName.trim() || null,
        contactMethod: draft.contactMethod,
      });
    } catch {
      setErrorMsg(
        "Erreur réseau. Vérifiez votre connexion et réessayez, ou contactez-moi directement via WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  }, [draft, honeypot, relatedProjectObj, relatedProjectSlug, relatedServiceSlug, submitting]);

  // Global keyboard shortcuts (A-G for choice steps, Enter for text steps)
  useEffect(() => {
    if (submittedResult) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement?.tagName || "").toLowerCase();
      const isInput = activeTag === "input" || activeTag === "textarea";

      if (e.key === "Escape" && countryDropdownOpen) {
        setCountryDropdownOpen(false);
        return;
      }

      // A-G shortcuts on choice steps (1, 3, 4) when not typing in search input
      if (!isInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const key = e.key.toUpperCase();
        if (draft.step === 1) {
          const match = PROJECT_TYPES.find((p) => p.key === key);
          if (match) {
            e.preventDefault();
            setDraft((prev) => ({ ...prev, projectType: match.id }));
            window.setTimeout(() => goToStep(2), 180);
            return;
          }
        }
        if (draft.step === 3) {
          const match = DEADLINES.find((d) => d.key === key);
          if (match) {
            e.preventDefault();
            setDraft((prev) => ({ ...prev, deadline: match.id }));
            window.setTimeout(() => goToStep(4), 180);
            return;
          }
        }
        if (draft.step === 4) {
          const match = BUDGET_RANGES[draft.currency].find((b) => b.key === key);
          if (match) {
            e.preventDefault();
            setDraft((prev) => ({ ...prev, budgetRange: match.id }));
            window.setTimeout(() => goToStep(5), 180);
            return;
          }
        }
      }

      if (e.key === "Enter") {
        if (draft.step === 2) {
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            if (draft.projectDescription.trim().length >= 10) {
              goToStep(3);
            } else {
              setErrorMsg("Merci de décrire votre projet en quelques mots (10 caractères minimum).");
            }
          }
        } else if (draft.step === 5 && !e.shiftKey) {
          e.preventDefault();
          goToStep(6);
        } else if (draft.step === 6 && isInput && !countryDropdownOpen) {
          e.preventDefault();
          submitForm();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [countryDropdownOpen, draft, goToStep, submitForm, submittedResult]);

  const progressPct = submittedResult ? 100 : Math.round((draft.step / TOTAL_STEPS) * 100);

  // ================= CONFIRMATION SCREEN =================
  if (submittedResult) {
    const prenom = submittedResult.firstName;
    return (
      <div className="flex min-h-[100dvh] flex-col bg-paper text-ink">
        <div className="h-[3px] w-full bg-accent" />
        <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center px-6 py-16">
          <h1 className="mt-4 text-title font-semibold tracking-[-0.03em] text-ink">
            {prenom ? `Merci, ${prenom} !` : "Merci !"}
          </h1>
          <p className="mt-5 text-lead text-ink/85">
            Votre demande a bien été reçue. Je vais étudier votre projet et revenir vers vous sous
            48 heures.
          </p>
          <p className="mt-3 text-base text-muted">
            {submittedResult.contactMethod === "whatsapp"
              ? "La réponse vous sera envoyée directement sur WhatsApp."
              : "La réponse vous sera envoyée par e-mail (un accusé de réception vient de vous être adressé)."}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/projets" className="btn-primary">
              <span>Découvrir mes réalisations</span>
            </Link>
            <Link href="/" className="btn-outline">
              <span>Retour à l&apos;accueil</span>
            </Link>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "quote_confirmation" })}
              className="btn-outline"
            >
              <WhatsAppIcon className="h-4 w-4 text-accent" />
              <span>Continuer la discussion sur WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-paper text-ink">
      {/* Barre de progression très fine */}
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-border">
        <motion.div
          className="h-full bg-accent"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: "spring", bounce: 0, duration: 0.35 }
          }
        />
      </div>

      {/* Header minimal du formulaire */}
      <header className="mx-auto flex w-full max-w-[680px] items-center justify-between px-6 pt-7">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          <span>{draft.step > 1 ? "Précédent" : "Retour"}</span>
        </button>

        <span className="text-xs font-medium tabular-nums text-muted">
          {draft.step} sur {TOTAL_STEPS}
        </span>

        <Link
          href="/"
          aria-label="Fermer le formulaire"
          className="inline-flex min-h-[40px] items-center px-2 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          Fermer
        </Link>
      </header>

      {/* Contenu principal centré (680px max, aligné à gauche) */}
      <main className="mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center px-6 pb-28 pt-8">
        {relatedProjectObj && (
          <p className="mb-4 text-sm text-muted">
            Projet associé : <strong className="font-semibold text-ink">{relatedProjectObj.name}</strong>
          </p>
        )}

        {/* Champ honeypot antispam invisible */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-field">Site web</label>
          <input
            id="website-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* ---------------- ÉTAPE 1 : LE BESOIN ---------------- */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={draft.step}
            initial={prefersReduced ? false : { opacity: 0, y: direction * 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: direction * -10 }}
            transition={{ type: "spring", bounce: 0, duration: 0.28 }}
          >
        {draft.step === 1 && (
          <div className="animate-[fadeIn_0.25s_ease-out]">
            <h1 className="mt-3 text-title font-semibold tracking-[-0.03em] text-ink">
              Que souhaitez-vous créer&nbsp;?
            </h1>
            <p className="mt-2 text-base text-muted">
              Sélectionnez ce qui correspond le mieux à votre projet.
            </p>

            <ul className="mt-7 space-y-2.5">
              {PROJECT_TYPES.map((option) => {
                const selected = draft.projectType === option.id;
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft((prev) => ({ ...prev, projectType: option.id }));
                        window.setTimeout(() => goToStep(2), 180);
                      }}
                      className={`group flex min-h-[52px] w-full items-center justify-between gap-4 rounded-md border px-4 py-3 text-left transition-colors ${
                        selected
                          ? "border-accent bg-white text-ink shadow-[0_0_0_1px_#0071E3]"
                          : "border-border bg-white text-ink hover:border-[#86868B]"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xs border text-xs font-semibold ${
                            selected
                              ? "border-accent bg-accent text-white"
                              : "border-border bg-paper text-muted group-hover:text-ink"
                          }`}
                        >
                          {option.key}
                        </span>
                        <span className="text-[0.9375rem] font-medium">{option.label}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* ---------------- ÉTAPE 2 : LA DESCRIPTION ---------------- */}
        {draft.step === 2 && (
          <div className="animate-[fadeIn_0.25s_ease-out]">
            <h1 className="mt-3 text-title font-semibold tracking-[-0.03em] text-ink">
              Parlez-moi de votre projet.
            </h1>
            <p className="mt-2 text-base text-muted">
              Quelques phrases suffisent pour commencer.
            </p>

            <div className="mt-7">
              <textarea
                ref={textareaRef}
                value={draft.projectDescription}
                onChange={(e) => {
                  setErrorMsg("");
                  setDraft((prev) => ({ ...prev, projectDescription: e.target.value }));
                }}
                placeholder={
                  selectedProjectType?.placeholder ||
                  "Décrivez votre besoin, vos objectifs ou collez l'URL de votre site actuel..."
                }
                rows={4}
                className="w-full resize-none rounded-md border border-border bg-white p-4 text-base leading-relaxed text-ink placeholder:text-muted/70 focus:border-accent"
              />
            </div>

            {errorMsg && <p className="mt-3 text-sm font-medium text-[#E30000]">{errorMsg}</p>}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  if (draft.projectDescription.trim().length < 10) {
                    setErrorMsg(
                      "Merci de décrire votre projet en quelques mots (10 caractères minimum).",
                    );
                    return;
                  }
                  goToStep(3);
                }}
                className="btn-primary w-full sm:w-auto"
              >
                <span>Continuer</span>
              </button>
              <span className="hidden text-xs text-muted sm:inline">
                <kbd className="border border-border bg-white px-1.5 py-0.5">Ctrl/Cmd + Entrée</kbd>{" "}
                pour continuer
              </span>
            </div>
          </div>
        )}

        {/* ---------------- ÉTAPE 3 : LE DÉLAI ---------------- */}
        {draft.step === 3 && (
          <div className="animate-[fadeIn_0.25s_ease-out]">
            <h1 className="mt-3 text-title font-semibold tracking-[-0.03em] text-ink">
              Quand souhaitez-vous lancer votre projet ?
            </h1>

            <ul className="mt-7 space-y-2.5">
              {DEADLINES.map((option) => {
                const selected = draft.deadline === option.id;
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft((prev) => ({ ...prev, deadline: option.id }));
                        window.setTimeout(() => goToStep(4), 180);
                      }}
                      className={`group flex min-h-[52px] w-full items-center justify-between gap-4 rounded-md border px-4 py-3 text-left transition-colors ${
                        selected
                          ? "border-accent bg-white text-ink shadow-[0_0_0_1px_#0071E3]"
                          : "border-border bg-white text-ink hover:border-[#86868B]"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xs border text-xs font-semibold ${
                            selected
                              ? "border-accent bg-accent text-white"
                              : "border-border bg-paper text-muted group-hover:text-ink"
                          }`}
                        >
                          {option.key}
                        </span>
                        <span className="text-[0.9375rem] font-medium">{option.label}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* ---------------- ÉTAPE 4 : LE BUDGET ---------------- */}
        {draft.step === 4 && (
          <div className="animate-[fadeIn_0.25s_ease-out]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Choisir la devise"
                className="inline-flex border border-border bg-white p-0.5 text-xs"
              >
                {(["EUR", "USD"] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, currency: curr }))}
                    className={`px-2.5 py-1 font-medium transition-colors ${
                      draft.currency === curr ? "rounded-full bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "text-muted hover:text-ink"
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            <h1 className="mt-3 text-title font-semibold tracking-[-0.03em] text-ink">
              Quel budget envisagez-vous pour ce projet ?
            </h1>
            <p className="mt-2 text-base text-muted">
              Une estimation suffit. Cela me permettra de vous proposer une solution adaptée.
            </p>

            <ul className="mt-7 space-y-2">
              {BUDGET_RANGES[draft.currency].map((option) => {
                const selected = draft.budgetRange === option.id;
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft((prev) => ({ ...prev, budgetRange: option.id }));
                        window.setTimeout(() => goToStep(5), 180);
                      }}
                      className={`group flex min-h-[48px] w-full items-center justify-between gap-4 border px-4 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-accent bg-white text-ink shadow-[0_0_0_1px_#0071E3]"
                          : "border-border bg-white text-ink hover:border-[#86868B]"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xs border text-xs font-semibold ${
                            selected
                              ? "border-accent bg-accent text-white"
                              : "border-border bg-paper text-muted group-hover:text-ink"
                          }`}
                        >
                          {option.key}
                        </span>
                        <span className="text-[0.9375rem] font-medium">{option.label}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  setDraft((prev) => ({ ...prev, budgetRange: "" }));
                  goToStep(5);
                }}
                className="text-sm font-medium text-muted underline decoration-border underline-offset-4 hover:text-ink"
              >
                Passer cette question</button>
            </div>
          </div>
        )}

        {/* ---------------- ÉTAPE 5 : LE PRÉNOM ---------------- */}
        {draft.step === 5 && (
          <div className="animate-[fadeIn_0.25s_ease-out]">
            <h1 className="mt-3 text-title font-semibold tracking-[-0.03em] text-ink">
              Comment puis-je vous appeler ?
            </h1>

            <div className="mt-7">
              <input
                ref={firstNameRef}
                type="text"
                autoComplete="given-name"
                value={draft.firstName}
                onChange={(e) => setDraft((prev) => ({ ...prev, firstName: e.target.value }))}
                placeholder="Votre prénom"
                className="w-full rounded-md border border-border bg-white px-4 py-4 text-xl font-medium text-ink placeholder:text-muted/60 focus:border-accent"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => goToStep(6)} className="btn-primary w-full sm:w-auto">
                <span>Continuer</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft((prev) => ({ ...prev, firstName: "" }));
                  goToStep(6);
                }}
                className="text-sm font-medium text-muted underline decoration-border underline-offset-4 hover:text-ink"
              >
                Passer</button>
            </div>
          </div>
        )}

        {/* ---------------- ÉTAPE 6 : LA COORDONNÉE ---------------- */}
        {draft.step === 6 && (
          <div className="animate-[fadeIn_0.25s_ease-out]">
            <h1 className="mt-3 text-title font-semibold tracking-[-0.03em] text-ink">
              {draft.firstName.trim()
                ? `${draft.firstName.trim()}, où puis-je vous envoyer votre devis ?`
                : "Où puis-je vous envoyer votre devis ?"}
            </h1>
            <p className="mt-2 text-base text-muted">
              Choisissez le moyen de contact qui vous convient.
            </p>

            {/* Deux choix visuels simples */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg("");
                  setDraft((prev) => ({ ...prev, contactMethod: "whatsapp" }));
                }}
                className={`flex min-h-[56px] items-center justify-center gap-2.5 border px-4 py-3 text-sm font-semibold transition-colors ${
                  draft.contactMethod === "whatsapp"
                    ? "border-accent bg-white text-ink shadow-[0_0_0_1px_#0071E3]"
                    : "border-border bg-white text-ink hover:border-[#86868B]"
                }`}
              >
                <WhatsAppIcon
                  className={`h-4 w-4 ${
                    draft.contactMethod === "whatsapp" ? "text-accent" : "text-ink"
                  }`}
                />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setErrorMsg("");
                  setDraft((prev) => ({ ...prev, contactMethod: "email" }));
                }}
                className={`flex min-h-[56px] items-center justify-center gap-2 border px-4 py-3 text-sm font-semibold transition-colors ${
                  draft.contactMethod === "email"
                    ? "border-accent bg-white text-ink shadow-[0_0_0_1px_#0071E3]"
                    : "border-border bg-white text-ink hover:border-[#86868B]"
                }`}
              >
                <span>E-mail</span>
              </button>
            </div>

            {/* Champ WhatsApp uniquement */}
            {draft.contactMethod === "whatsapp" && (
              <div className="mt-6 space-y-3">
                <label htmlFor="whatsapp-phone" className="eyebrow block">
                  Numéro WhatsApp
                </label>
                <div className="relative flex gap-2">
                  {/* Sélecteur international d'indicatif */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setCountryDropdownOpen((v) => !v)}
                      aria-expanded={countryDropdownOpen}
                      className="flex h-[54px] min-w-[112px] items-center justify-between gap-2 rounded-md border border-border bg-white px-3 text-sm font-medium text-ink hover:border-ink"
                    >
                      <span>{draft.countryIso}</span>
                      <span className="tabular-nums text-muted">{draft.countryCode}</span>
                    </button>

                    {countryDropdownOpen && (
                      <div className="absolute left-0 top-[58px] z-30 w-72 overflow-hidden rounded-md border border-border bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                        <div className="border-b border-border p-2">
                          <input
                            type="text"
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            placeholder="Rechercher un pays ou +243..."
                            autoFocus
                            className="w-full border border-border bg-paper px-3 py-2 text-xs text-ink focus:border-accent"
                          />
                        </div>
                        <ul className="max-h-56 overflow-y-auto divide-y divide-border">
                          {filteredCountries.map((c) => (
                            <li key={c.iso + c.dial}>
                              <button
                                type="button"
                                onClick={() => {
                                  setDraft((prev) => ({
                                    ...prev,
                                    countryCode: c.dial,
                                    countryIso: c.iso,
                                  }));
                                  setCountryDropdownOpen(false);
                                  setCountrySearch("");
                                }}
                                className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs hover:bg-paper"
                              >
                                <span className="font-medium text-ink">{c.name}</span>
                                <span className="tabular-nums text-muted">{c.dial}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <input
                    id="whatsapp-phone"
                    ref={phoneRef}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    value={draft.phone}
                    onChange={(e) => {
                      setErrorMsg("");
                      setDraft((prev) => ({ ...prev, phone: formatPhoneInput(e.target.value) }));
                    }}
                    placeholder={
                      COUNTRIES.find((c) => c.iso === draft.countryIso)?.placeholder ||
                      "6 12 34 56 78"
                    }
                    className="h-[54px] flex-1 rounded-md border border-border bg-white px-4 text-base font-medium tabular-nums text-ink placeholder:text-muted/60 focus:border-accent"
                  />
                </div>
              </div>
            )}

            {/* Champ E-mail uniquement */}
            {draft.contactMethod === "email" && (
              <div className="mt-6 space-y-2">
                <label htmlFor="contact-email" className="eyebrow block">
                  Adresse e-mail
                </label>
                <input
                  id="contact-email"
                  ref={emailRef}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={draft.email}
                  onChange={(e) => {
                    setErrorMsg("");
                    setDraft((prev) => ({ ...prev, email: e.target.value }));
                  }}
                  placeholder="vous@entreprise.com"
                  className="h-[54px] w-full rounded-md border border-border bg-white px-4 text-base font-medium text-ink placeholder:text-muted/60 focus:border-accent"
                />
              </div>
            )}

            {errorMsg && <p className="mt-4 text-sm font-medium text-[#E30000]">{errorMsg}</p>}

            {draft.contactMethod && (
              <div className="mt-8 space-y-4">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={submitForm}
                  className="btn-accent w-full justify-between disabled:opacity-60 sm:w-auto sm:min-w-[260px]"
                >
                  <span>{submitting ? "Envoi en cours…" : "Recevoir mon devis"}</span>
                </button>

                <p className="text-xs leading-relaxed text-muted">
                  Vos coordonnées seront uniquement utilisées pour répondre à votre demande.{" "}
                  <Link href="/confidentialite" className="underline hover:text-ink">
                    Politique de confidentialité
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
