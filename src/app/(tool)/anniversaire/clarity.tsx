"use client";

import { useEffect, useState } from "react";

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] };
const preferenceKey = "birthday-clarity";

export default function ClarityConsent({ projectId }: { projectId: string }) {
  const [preference, setPreference] = useState<string | null | undefined>();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(preferenceKey);
    setPreference(saved);
    setOpen(saved === null);
  }, []);

  useEffect(() => {
    if (preference !== "yes" || document.getElementById("birthday-clarity-tag")) return;
    const browser = window as Window & { clarity?: Clarity };
    const clarity: Clarity = (...args) => { (clarity.q ??= []).push(args); };
    browser.clarity ??= clarity;
    browser.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });

    const script = document.createElement("script");
    script.id = "birthday-clarity-tag";
    script.src = `https://www.clarity.ms/tag/${projectId}`;
    script.async = true;
    document.head.appendChild(script);
  }, [preference, projectId]);

  function choose(value: "yes" | "no") {
    localStorage.setItem(preferenceKey, value);
    setPreference(value);
    setOpen(false);
    if (value === "no" && preference === "yes") {
      const browser = window as Window & { clarity?: Clarity };
      browser.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      window.location.reload();
    }
  }

  if (preference === undefined) return null;
  if (!open) return <button className="text-sm underline" onClick={() => setOpen(true)}>Préférences de mesure d’audience</button>;

  return <section aria-label="Mesure d’audience" className="space-y-3 rounded-xl border border-ink/15 bg-white p-4 text-sm">
    <p>Microsoft Clarity peut mesurer l’utilisation de cette page si tu l’acceptes.</p>
    <div className="flex flex-wrap gap-3">
      <button className="rounded-full border border-ink/25 px-4 py-2" onClick={() => choose("no")}>Refuser</button>
      <button className="rounded-full border border-ink/25 px-4 py-2" onClick={() => choose("yes")}>Accepter</button>
    </div>
  </section>;
}
