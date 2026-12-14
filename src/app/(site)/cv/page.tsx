import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { buildMetadata } from "@/lib/seo";

const InteractiveCV = dynamic(() => import("@/components/cv/InteractiveCV"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-paper p-8">
      <p className="text-sm text-muted-aa">Chargement du CV interactif…</p>
    </div>
  ),
});

export const metadata: Metadata = buildMetadata({
  title: "CV interactif — Arnold OS",
  description:
    "Découvrez le parcours, les expériences (Ville de Lille, Dassault Systèmes, DIZAYNA) et les compétences d'Arnold Mubuanga dans une interface OS interactive.",
  path: "/cv",
  type: "profile",
});

export default function CVPage() {
  return (
    <>
      <InteractiveCV />
      {/* Contenu indexable et accessible sans JS */}
      <noscript>
        <div className="shell py-12">
          <h1>CV — Arnold Mubuanga Yate</h1>
          <p>
            Développeur, chef de projet informatique à la Ville de Lille, ancien Software
            Engineering Specialist chez Dassault Systèmes, fondateur de DIZAYNA.
          </p>
        </div>
      </noscript>
    </>
  );
}
