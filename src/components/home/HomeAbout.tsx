import Link from "next/link";

import { references } from "@/data/profile";
import { projects } from "@/data/projects";
import { figures } from "@/data/site";

export default function HomeAbout() {
  const allFigures = [
    ...figures,
    { value: `${projects.length}`, label: "projets présentés dans ce portfolio" },
  ];

  return (
    <section className="bg-paper py-20 lg:py-28" aria-labelledby="about-home-title">
      <div className="shell">
      <div className="grid-12 items-start">
        <div className="col-span-6 md:col-span-12 lg:col-span-5">
          <h2 id="about-home-title" className="text-title font-semibold text-ink">
            Derrière les projets, un développeur qui pilote aussi.
          </h2>
          <p className="mt-6 text-muted">
            Ils m&apos;ont fait confiance : {references.join(", ")}.
          </p>
        </div>

        <div className="col-span-6 mt-8 md:col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <div>
            <p className="text-lead text-ink">
              Entrepreneur et développeur passionné, j&apos;accompagne les entreprises et les
              organisations dans la conception de leurs produits numériques.
            </p>
            <p className="mt-5 text-muted">
              Mon expérience en développement et en pilotage de projets me permet d&apos;intervenir à
              chaque étape, de la première discussion jusqu&apos;à la mise en production.
            </p>
            <p className="mt-4 text-muted">
              Entre Lille, Bruxelles et Kinshasa, je travaille avec des équipes et des
              entrepreneurs qui souhaitent donner vie à leurs ambitions numériques.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/a-propos" className="btn-primary">
                Découvrir mon parcours
              </Link>
              <Link href="/cv" className="link text-[1.0625rem]">
                Voir le CV interactif
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Chiffres clés documentés */}
      <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-border pt-10 lg:grid-cols-4">
        {allFigures.map((fig) => (
          <div key={fig.label} className="pr-6">
            <dt className="sr-only">{fig.label}</dt>
            <dd className="text-[clamp(2.4rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.02em] tabular-nums text-ink">
              {fig.value}
            </dd>
            <dd className="mt-3 text-muted">{fig.label}</dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}
