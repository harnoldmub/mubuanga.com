import type { Metadata } from "next";
import { Suspense } from "react";

import ProjectsArchive from "@/components/work/ProjectsArchive";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projets sélectionnés",
  description:
    "Toutes les réalisations d'Arnold Mubuanga : plateformes SaaS, applications web, sites vitrines premium, institutions et événementiel.",
  path: "/projets",
});

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="shell py-32">
          <p className="text-sm text-muted-aa">Chargement des réalisations…</p>
        </div>
      }
    >
      <ProjectsArchive />
    </Suspense>
  );
}
