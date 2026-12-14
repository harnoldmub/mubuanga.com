import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";

import RibEasterEgg from "@/components/games/RibEasterEgg";
import BankDetails, { type BankField } from "@/components/ui/BankDetails";
import { profile } from "@/data/profile";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Coordonnées bancaires",
  description: "Coordonnées bancaires d'Arnold Mubuanga Yate.",
  path: "/rib",
  noIndex: true,
});

const IBAN = "FR80 2043 3026 26N2 6589 6116 230";

const FIELDS: readonly BankField[] = [
  { label: "Titulaire", value: "MUBUANGA YATE" },
  { label: "IBAN", value: IBAN, copyValue: IBAN.replace(/\s+/g, ""), primary: true },
  { label: "BIC / SWIFT", value: "NTSBFRM1XXX" },
  { label: "Banque", value: "N26", copyable: false },
];

const PDF = "/assets/rib.pdf";
const hasPdf = existsSync(path.join(process.cwd(), "public", "assets", "rib.pdf"));

export default function RibPage() {
  return (
    <section className="flex flex-1 items-start justify-center px-gutter pb-12 pt-8 sm:items-center sm:pb-16">
      <div className="w-full max-w-[36rem]">
        <h1 className="mt-2 text-[clamp(1.75rem,7vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
          {profile.name}
        </h1>

        <div className="mt-6">
          <BankDetails fields={FIELDS} />
        </div>

        {hasPdf && (
          <a href={PDF} download className="btn-outline mt-3 w-full justify-center">
            Télécharger le RIB (PDF)
          </a>
        )}

        <p className="mt-6 text-sm leading-6 text-muted-aa">
          Vérifiez toujours ces coordonnées auprès de moi avant d&apos;émettre un virement.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-4">
          <RibEasterEgg />
          <a
            href={`mailto:${profile.email}`}
            className="text-xs font-medium text-muted-aa underline decoration-border underline-offset-4 hover:text-ink"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  );
}
