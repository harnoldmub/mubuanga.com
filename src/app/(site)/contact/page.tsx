import type { Metadata } from "next";
import { Suspense } from "react";

import ConversationalQuoteForm from "@/components/contact/ConversationalQuoteForm";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Démarrer un projet — Demande de devis",
  description:
    "Parlez-moi de votre projet en 6 questions simples (environ 1 minute) et recevez une réponse personnalisée sous 48 heures.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-paper p-8">
          <p className="text-sm text-muted-aa">Préparation du formulaire…</p>
        </div>
      }
    >
      <ConversationalQuoteForm />
    </Suspense>
  );
}
