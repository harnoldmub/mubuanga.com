import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getProject, projectImage } from "@/data/projects";
import { services } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services & Expertises",
  description:
    "Sites internet premium, applications web et mobiles, e-commerce, logiciels de gestion, intelligence artificielle et pilotage de projets numériques.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="pb-section pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))]">
      {/* En-tête */}
      <section className="shell pb-12 text-center">
        <h1 className="mx-auto max-w-[16ch] text-display font-semibold text-ink">
          Comment puis-je vous accompagner&nbsp;?
        </h1>
        <p className="mx-auto mt-6 max-w-[40rem] text-lead text-muted">
          Un interlocuteur unique pour cadrer votre besoin, concevoir l&apos;interface, développer
          la solution et la mettre en production entre la France, la Belgique et la RD Congo.
        </p>

        <nav
          aria-label="Accès rapide aux expertises"
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2"
        >
          {services.map((service) => (
            <a key={service.id} href={`#${service.id}`} className="link">
              {service.title}
            </a>
          ))}
        </nav>
      </section>

      {/* Liste détaillée des 6 expertises */}
      <div className="shell">
        {services.map((service) => {
          const examples = service.examples
            .map((slug) => getProject(slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="scroll-mt-[calc(var(--header-h)+1.5rem)] border-t border-border py-14 lg:py-20"
            >
              <div className="grid-12 items-start">
                <div className="col-span-6 md:col-span-12 lg:col-span-5">
                  <h2 id={`${service.id}-title`} className="text-title font-semibold text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lead text-ink">{service.lead}</p>
                  <p className="mt-4 text-muted">{service.body}</p>

                  <div className="mt-7">
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="btn-primary"
                    >
                      Discuter de ce besoin
                    </Link>
                  </div>
                </div>

                <div className="col-span-6 mt-8 md:col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
                  <div>
                    <p className="eyebrow">Ce que vous recevez</p>
                    <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="text-ink">
                          {item}
                        </li>
                      ))}
                    </ul>

                    {examples.length > 0 && (
                      <div className="mt-10">
                        <p className="eyebrow">Projets associés</p>
                        <div className="mt-4 grid gap-4 sm:grid-cols-3">
                          {examples.map((project) => (
                            <Link
                              key={project.slug}
                              href={`/projets/${project.slug}`}
                              className="group block"
                            >
                              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-paper">
                                <Image
                                  src={projectImage(project.slug, "desktop")}
                                  alt={project.name}
                                  fill
                                  sizes="(max-width: 767px) 80vw, 18vw"
                                  className="object-cover object-top transition-transform duration-500 ease-expo group-hover:scale-[1.04]"
                                />
                              </div>
                              <p className="mt-2 truncate text-sm text-ink group-hover:text-accent-link">
                                {project.name}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
