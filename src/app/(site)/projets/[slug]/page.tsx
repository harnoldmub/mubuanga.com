import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import AmcrosBackofficeDemo from "@/components/work/AmcrosBackofficeDemo";
import CaseStudyTracker from "@/components/work/CaseStudyTracker";
import ProjectMediaPreview from "@/components/work/ProjectMediaPreview";
import {
  getProject,
  getProjectNeighbours,
  projectImage,
  projectOgImage,
  projectSections,
  publishedProjects,
} from "@/data/projects";
import { buildMetadata, JsonLd, siteUrl } from "@/lib/seo";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  if (!project || project.comingSoon) {
    return buildMetadata({ title: "Projet introuvable", noIndex: true });
  }

  const base = buildMetadata({
    title: `${project.name} — ${project.category}`,
    description: `${project.tagline} ${project.summary}`.slice(0, 200),
    path: `/projets/${project.slug}`,
    type: "article",
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [{ url: projectOgImage(project.slug), width: 1200, height: 630, alt: project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — ${project.category}`,
      description: `${project.tagline} ${project.summary}`.slice(0, 200),
      images: [projectOgImage(project.slug)],
    },
  };
}

function CaseChapter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid-12 border-t border-border py-10 lg:py-14">
      <h2 className="col-span-6 text-heading font-semibold text-ink md:col-span-12 lg:col-span-4">
        {title}
      </h2>
      <div className="col-span-6 mt-4 md:col-span-12 lg:col-span-8 lg:mt-0">{children}</div>
    </section>
  );
}

export default function CaseStudyPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project || project.comingSoon) notFound();

  const { previous, next } = getProjectNeighbours(project.slug);
  const sections = projectSections(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.tagline,
    description: project.summary,
    url: `${siteUrl}/projets/${project.slug}`,
    dateCreated: project.year,
    genre: project.category,
    inLanguage: "fr-FR",
    image: `${siteUrl}${projectImage(project.slug)}`,
    creator: { "@id": `${siteUrl}/#person` },
    ...(project.url ? { sameAs: project.url } : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <CaseStudyTracker slug={project.slug} category={project.category} />

      <article className="pb-section pt-[calc(var(--header-h)+clamp(2rem,5vw,4.5rem))]">
        <header className="shell">
          <Link
            href="/projets"
            className="link inline-flex min-h-[40px] items-center text-sm"
          >
            Tous les projets
          </Link>

          <div className="grid-12 mt-8 items-end">
            <div className="col-span-6 md:col-span-12 lg:col-span-8">
              <h1 className="text-display font-semibold text-ink">
                {project.name}
              </h1>
              <p className="mt-4 max-w-[54ch] text-lead text-muted">{project.tagline}</p>
            </div>

            <div className="col-span-6 mt-6 flex flex-wrap gap-3 md:col-span-12 lg:col-span-4 lg:mt-0 lg:justify-end">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  Visiter le site
                </a>
              )}
              <Link
                href={`/contact?project=${project.slug}`}
                className="btn-primary"
              >
                Projet similaire
              </Link>
            </div>
          </div>
          <div className="mt-10">
            <ProjectMediaPreview
              project={project}
              priority
              aspectClass="aspect-[16/9]"
              sizes="100vw"
            />
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div>
              <dt className="eyebrow">Projet</dt>
              <dd className="mt-1 text-muted">{project.name}</dd>
            </div>
            <div>
              <dt className="eyebrow">Secteur</dt>
              <dd className="mt-1 text-muted">{project.category}</dd>
            </div>
            <div>
              <dt className="eyebrow">Année</dt>
              <dd className="mt-1 tabular-nums text-muted">{project.year}</dd>
            </div>
            <div>
              <dt className="eyebrow">Mon rôle</dt>
              <dd className="mt-1 text-muted">{project.role}</dd>
            </div>
          </dl>

          <p className="mt-8 max-w-[66ch] text-lead text-ink/90">{project.summary}</p>
        </header>

        {/* Corps éditorial */}
        <div className="shell mt-14">
          <CaseChapter title="Le contexte">
            <p className="measure text-ink">{project.context}</p>
          </CaseChapter>

          <CaseChapter title="La problématique">
            <p className="measure text-ink">{project.challenge}</p>
          </CaseChapter>

          <CaseChapter title="La solution apportée">
            <p className="measure text-ink">{project.solution}</p>
            <div className="mt-6">
              <p className="eyebrow">Prestations réalisées</p>
              <ul className="mt-2 space-y-1">
                {project.contribution.map((item) => (
                  <li key={item} className="text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </CaseChapter>
          <CaseChapter title="Interfaces desktop & mobile">
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-paper">
                  <Image
                    src={projectImage(project.slug, "desktop")}
                    alt={`${project.name} — version desktop`}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="pt-2 text-sm text-muted">Ordinateur</p>
              </div>

              <div className="md:col-span-4">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-paper">
                  <Image
                    src={projectImage(project.slug, "mobile")}
                    alt={`${project.name} — version mobile`}
                    fill
                    sizes="(max-width: 767px) 60vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="pt-2 text-sm text-muted">Mobile</p>
              </div>
            </div>

            {sections.desktop.length > 0 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {sections.desktop.map((src, idx) => (
                  <div key={src}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-paper">
                      <Image
                        src={src}
                        alt={`${project.name} — capture écran ${idx + 1}`}
                        fill
                        sizes="(max-width: 767px) 100vw, 35vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CaseChapter>
          <CaseChapter title="Fonctionnalités principales">
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li key={feat} className="text-ink">
                  {feat}
                </li>
              ))}
            </ul>
          </CaseChapter>
          {project.outcome && (
            <CaseChapter title="Résultats & impact">
              <p className="measure text-ink">{project.outcome}</p>
            </CaseChapter>
          )}

          {/* Aperçu interactif du back-office Amcros avec données de démonstration */}
          {(project.slug === "amcros-institut" || project.slug === "amcros-events") && (
            <section className="border-t border-border py-12 lg:py-16" aria-label="Démo du back-office Amcros">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h2 className="mt-2 text-title font-semibold text-ink">
                    Back-office de gestion Amcros
                  </h2>
                </div>
                <p className="text-sm text-muted">
                  Données fictives de démonstration : cliquez sur les onglets et les statuts pour tester.
                </p>
              </div>
              <AmcrosBackofficeDemo />
            </section>
          )}
        </div>

        {/* Contextual call to action, then neighbours as plain links */}
        <section className="shell mt-12">
          <div className="rounded-xl bg-paper px-6 py-12 text-center lg:py-16">
            <h2 className="text-title font-semibold text-ink">Vous souhaitez un projet similaire&nbsp;?</h2>
            <p className="mx-auto mt-3 max-w-[36rem] text-muted">
              Démarrez votre demande en une minute. {project.name} sera associé à votre demande
              comme référence.
            </p>
            <Link href={`/contact?project=${project.slug}`} className="btn-primary mt-7">
              Démarrer un projet similaire
            </Link>
          </div>
        </section>

        <nav
          aria-label="Projets voisins"
          className="shell mt-12 flex flex-col gap-6 sm:flex-row sm:justify-between"
        >
          {previous && (
            <Link href={`/projets/${previous.slug}`} className="group">
              <span className="block text-sm text-muted">Projet précédent</span>
              <span className="link text-lg">{previous.name}</span>
            </Link>
          )}
          {next && (
            <Link href={`/projets/${next.slug}`} className="group sm:text-right">
              <span className="block text-sm text-muted">Projet suivant</span>
              <span className="link text-lg">{next.name}</span>
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
