import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import InteractiveTimeline from "@/components/about/InteractiveTimeline";
import {
  aboutParagraphs,
  approach,
  languages,
  profile,
  references,
  stack,
  ventures,
} from "@/data/profile";
import { projects } from "@/data/projects";
import { figures } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos — Parcours & crédibilité",
  description:
    "Arnold Mubuanga Yate — Développeur, chef de projet informatique à la Ville de Lille, ancien de Dassault Systèmes et fondateur de DIZAYNA.",
  path: "/a-propos",
  type: "profile",
});

export default function AboutPage() {
  return (
    <div className="pb-section pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))]">
      {/* En-tête */}
      <section className="shell pb-4">
        <h1 className="max-w-[18ch] text-display font-semibold text-ink">
          Derrière les projets, un développeur qui pilote aussi.
        </h1>
      </section>

      {/* Portrait & présentation */}
      <section className="shell py-14 lg:py-20">
        <div className="grid-12 items-start">
          <div className="col-span-6 md:col-span-5 lg:col-span-4">
            <div>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-paper">
                <Image
                  src="/assets/portraits/arnold-portrait.webp"
                  alt={`Portrait d'${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 767px) 92vw, 32vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="pt-3 text-sm text-muted">
                {profile.name}, entre Lille, Bruxelles et Kinshasa
              </p>
            </div>
          </div>

          <div className="col-span-6 mt-8 md:col-span-7 md:mt-0 lg:col-span-7 lg:col-start-6">
            <div>
              <p className="text-lead text-ink">
                Entrepreneur et développeur passionné, j&apos;accompagne les entreprises et les
                organisations dans la conception de leurs produits numériques.
              </p>
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact" className="btn-primary">
                Travailler avec moi
              </Link>
              <Link href="/cv" className="link text-[1.0625rem]">
                Ouvrir le CV interactif
              </Link>
            </div>
          </div>
        </div>

        {/* Chiffres documentés */}
        <dl className="mt-16 grid grid-cols-2 border-t border-border pt-10 lg:grid-cols-4">
          {[
            ...figures,
            { value: `${projects.length}`, label: "projets documentés dans le portfolio" },
          ].map((stat) => (
            <div key={stat.label} className="pb-6 pr-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-[clamp(2.2rem,3.8vw,3.2rem)] font-semibold leading-none tracking-[-0.02em] tabular-nums text-ink">
                {stat.value}
              </dd>
              <dd className="mt-3 text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Timeline interactive */}
      <section className="shell py-6" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="sr-only">
          Parcours professionnel
        </h2>
        <InteractiveTimeline />
      </section>

      {/* Méthode de travail */}
      <section className="shell py-16 lg:py-24" aria-labelledby="method-title">
        <h2 id="method-title" className="text-title font-semibold text-ink">
          De l&apos;idée à la mise en production
        </h2>

        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((step) => (
            <li key={step.step} className="border-t border-border pt-5">
              <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Activités entrepreneuriales & DIZAYNA */}
      <section className="shell border-t border-border py-16" aria-labelledby="ventures-title">
        <div className="grid-12 items-start">
          <div className="col-span-6 md:col-span-12 lg:col-span-4">
            <h2 id="ventures-title" className="text-title font-semibold text-ink">
              Mes produits et initiatives
            </h2>
            <p className="mt-4 text-muted">
              DIZAYNA, Daylora et mes studios créatifs sont les terrains où j&apos;expérimente,
              cadre et livre des produits complets de bout en bout.
            </p>
          </div>

          <ul className="col-span-6 mt-8 divide-y divide-border border-y border-border md:col-span-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {ventures.map((v) => (
              <li key={v.name}>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-6 py-5"
                >
                  <div className="flex items-start gap-4">
                    {v.name === "DIZAYNA" && (
                      <div className="relative mt-0.5 h-10 w-10 shrink-0 overflow-hidden rounded-sm bg-paper p-1.5">
                        <Image
                          src="/assets/brand/logo-dizayna.png"
                          alt="DIZAYNA"
                          fill
                          sizes="40px"
                          className="object-contain p-1"
                        />
                      </div>
                    )}
                    <div>
                      <p className="text-lg font-semibold text-ink group-hover:text-accent-link">
                        {v.name}
                      </p>
                      <p className="mt-1 text-muted">{v.body}</p>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Références, Stack & Langues */}
      <section className="shell border-t border-border py-14">
        <div className="grid-12 gap-y-10">
          <div className="col-span-6 lg:col-span-4">
            <p className="eyebrow">Organisations</p>
            <p className="mt-3 text-muted">{references.join(", ")}</p>
          </div>

          <div className="col-span-6 lg:col-span-5">
            <p className="eyebrow">Technologies principales</p>
            <p className="mt-3 text-muted">{stack.join(", ")}</p>
          </div>

          <div className="col-span-6 lg:col-span-3">
            <p className="eyebrow">Langues</p>
            <ul className="mt-3 space-y-2">
              {languages.map((lang) => (
                <li key={lang.name} className="flex justify-between border-b border-border pb-2">
                  <span className="font-medium text-ink">{lang.name}</span>
                  <span className="text-muted">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
