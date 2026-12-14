import type { Metadata } from "next";
import Link from "next/link";

import { profile } from "@/data/profile";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description: "Mentions légales du portfolio d'Arnold Mubuanga Yate (mubuanga.com).",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <article className="shell pb-section pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))]">
      <div className="max-w-[68ch]">
        <h1 className="mt-4 text-title font-semibold text-ink">Mentions légales</h1>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-ink/85">
          <section>
            <h2 className="text-base font-semibold text-ink">Éditeur du site</h2>
            <p className="mt-2">
              Le site <strong>mubuanga.com</strong> est édité par{" "}
              <strong>{profile.name}</strong>, développeur, chef de projet informatique et
              entrepreneur digital.
            </p>
            <p className="mt-2">
              Contact :{" "}
              <a href={`mailto:${profile.email}`} className="underline">
                {profile.email}
              </a>
              , téléphone : {profile.phoneDisplay}
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">Propriété intellectuelle</h2>
            <p className="mt-2">
              L&apos;ensemble des contenus, textes, études de cas, interfaces et visuels présentés
              sur ce site sont la propriété de {profile.name} ou de ses clients respectifs. Toute
              reproduction sans autorisation préalable est interdite.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">Données personnelles</h2>
            <p className="mt-2">
              Consultez la{" "}
              <Link href="/confidentialite" className="underline">
                politique de confidentialité
              </Link>{" "}
              pour connaître les modalités de traitement des données transmises via le formulaire de
              contact.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
