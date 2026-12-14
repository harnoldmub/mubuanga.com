import Link from "next/link";

import SiteChrome from "@/components/layout/SiteChrome";
import RevealLines from "@/components/ui/RevealLines";
import { featuredProjects } from "@/data/projects";

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="flex min-h-[85svh] flex-col justify-between bg-paper pt-[calc(var(--header-h)+2rem)]">
        <div className="shell flex flex-1 flex-col justify-center py-16">
          <h1 className="mt-4 text-display font-semibold tracking-[-0.04em] text-ink">
            <RevealLines lines={["Page introuvable."]} immediate delay={0.05} />
          </h1>
          <p className="measure mt-6 text-lead text-muted-aa">
            L&apos;adresse demandée n&apos;existe pas ou a été déplacée. Vous pouvez revenir à
            l&apos;accueil ou explorer les réalisations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/" className="btn-primary">
              <span>Retour à l&apos;accueil</span>
            </Link>
            <Link href="/projets" className="btn-outline">
              <span>Voir les projets</span>
            </Link>
          </div>
        </div>

        <div className="shell border-t border-border py-8">
          <p className="eyebrow">Projets récents</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {featuredProjects.slice(0, 4).map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projets/${project.slug}`}
                  className="text-base font-medium text-ink underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteChrome>
  );
}
