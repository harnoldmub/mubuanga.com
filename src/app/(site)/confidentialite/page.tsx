import type { Metadata } from "next";

import { profile } from "@/data/profile";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et protection des données personnelles sur mubuanga.com.",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <article className="shell pb-section pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))]">
      <div className="max-w-[68ch]">
        <h1 className="mt-4 text-title font-semibold text-ink">Politique de confidentialité</h1>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-ink/85">
          <section>
            <h2 className="text-base font-semibold text-ink">Collecte des données</h2>
            <p className="mt-2">
              Les informations recueillies via le formulaire de demande de devis (prénom, type de
              projet, description, délai, budget indicatif et coordonnée choisie — e-mail ou numéro
              WhatsApp) sont collectées uniquement pour étudier votre projet et vous répondre.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">Utilisation et partage</h2>
            <p className="mt-2">
              Vos coordonnées ne sont jamais vendues, cédées à des tiers commerciaux ni transmises
              aux outils de mesure d&apos;audience. Seul {profile.name} a accès à ces demandes pour
              établir votre devis personnalisé.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">Conservation et droits</h2>
            <p className="mt-2">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et
              de suppression de vos données. Pour l&apos;exercer, écrivez à{" "}
              <a href={`mailto:${profile.email}`} className="underline">
                {profile.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
