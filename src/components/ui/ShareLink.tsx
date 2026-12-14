"use client";

import { useState } from "react";

export default function ShareLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const display = url.replace(/^https?:\/\//, "");

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Arnold Mubuanga Yate — AMY", url });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-8 border-t border-border pt-6">
      <p className="eyebrow">Partager cette carte</p>

      <button
        type="button"
        onClick={share}
        className="group mt-3 flex w-full items-center justify-between gap-4 rounded-md bg-white px-4 py-3.5 text-left"
      >
        <span className="min-w-0 truncate text-ink">{display}</span>
        <span
          className="shrink-0 text-accent-link"
        >
          {copied ? "Copié" : "Partager"}
        </span>
      </button>

      <p className="mt-2.5 text-xs text-muted">
        Envoyez ce lien pour transmettre mes coordonnées.
      </p>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Lien copié" : ""}
      </span>
    </div>
  );
}
