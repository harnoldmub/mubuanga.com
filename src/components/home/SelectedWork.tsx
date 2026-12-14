import Link from "next/link";

import ProjectMediaPreview from "@/components/work/ProjectMediaPreview";
import { featuredProjects, projects } from "@/data/projects";

/**
 * The recent work on Apple's light grey (#F5F5F7): four large captures, then
 * the next four as a quiet list. Each project is one link; no arrows, no
 * labels above the titles.
 */
export default function SelectedWork() {
  const primaryProjects = featuredProjects.slice(0, 4);
  const secondaryProjects = featuredProjects.slice(4, 8);

  return (
    <section
      id="realisations"
      className="scroll-mt-[var(--header-h)] bg-paper py-20 lg:py-28"
      aria-labelledby="selected-work-title"
    >
      <div className="shell">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2 id="selected-work-title" className="text-title font-semibold text-ink">
            Réalisations récentes
          </h2>
          <p className="mt-4 text-lead text-muted">
            Plateformes, sites et outils métier livrés pour des marques, des institutions et des
            événements.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {primaryProjects.map((project, i) => (
            <article key={project.slug}>
              <Link href={`/projets/${project.slug}`} className="group block">
                <ProjectMediaPreview
                  project={project}
                  priority={i < 2}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 767px) 100vw, 48vw"
                />
                <h3 className="mt-5 text-heading font-semibold text-ink">{project.name}</h3>
                <p className="mt-1.5 text-muted">{project.tagline}</p>
                <p className="mt-1 text-sm text-muted">
                  {project.category}, {project.year}
                </p>
              </Link>
            </article>
          ))}
        </div>

        {secondaryProjects.length > 0 && (
          <ul className="mt-16 divide-y divide-border border-y border-border">
            {secondaryProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projets/${project.slug}`}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-lg font-semibold text-ink">{project.name}</span>
                  <span className="text-muted sm:text-right">{project.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 text-center">
          <Link href="/projets" className="btn-outline">
            Voir les {projects.length} projets
          </Link>
        </div>
      </div>
    </section>
  );
}
