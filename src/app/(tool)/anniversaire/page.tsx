import type { Metadata } from "next";
import Image from "next/image";
import { gifts } from "@/data/gifts";
import { birthdayDb } from "@/lib/birthday-db";
import EntryForm from "./entry-form";
import ClarityConsent from "./clarity";
import GiftReservation from "./gift-reservation";
import { giftImages } from "@/data/gift-images";
import styles from "./wishlist.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Mon anniversaire",
  robots: { index: false, follow: false },
  alternates: { canonical: "/anniversaire" },
};

const link = "underline underline-offset-4 hover:no-underline";

export default async function BirthdayPage({ searchParams }: { searchParams: { merci?: string } }) {
  const clarityId = process.env.BIRTHDAY_CLARITY_ID;
  let reserved: Set<string> | undefined;
  try {
    const sql = birthdayDb();
    const rows = await sql<{ gift_id: string }[]>`SELECT gift_id FROM birthday_entries WHERE gift_id IS NOT NULL`;
    reserved = new Set(rows.map(({ gift_id }) => gift_id));
  } catch {
    // The catalog and contribution links stay available during a database outage.
  }

  return <div className={styles.page}><div className={styles.shell}>
    <header className={styles.header}>
      <p className={styles.date}>10 décembre 2026</p>
      <h1 className={styles.title}>Je fête mes 30 ans !</h1>
      <p className={styles.intro}>Quelques idées si tu veux marquer le coup. Tu peux aussi me laisser un mot que je découvrirai le 10 décembre.</p>
      <nav aria-label="Participer" className={styles.nav}>
        <a href="#cadeaux">Voir la liste</a>
        <a href="#participer">Participer à la cagnotte</a>
        <a href="#message">Me laisser un mot</a>
      </nav>
    </header>

    {searchParams.merci === "cadeau" && <p role="status" className={styles.panel}>Merci ! Ton cadeau est réservé.</p>}
    {!reserved && <p role="status">Les formulaires sont momentanément indisponibles. La liste reste consultable.</p>}

    <section id="cadeaux" className="scroll-mt-6">
      <div className={styles.catalogHeader}>
        <h2>Liste de cadeaux</h2>
        <p>Pointure 42 ou 42,5 · Chemise taille M</p>
      </div>
      <ul className={styles.grid}>
        {gifts.map(([id, name, url, detail]) => {
          const image = giftImages[id];
          return <li key={id} className={styles.tile}>
            {image && <div className={styles.visual}>
              <Image src={image} alt="" fill sizes="(max-width: 672px) 48vw, (max-width: 1008px) 33vw, 265px" className={styles.photo} />
            </div>}
            <div className={styles.tileBody}>
              {url && <p className={styles.source}>{new URL(url).hostname.replace(/^www\./, "")}</p>}
              <h3>{name}</h3>
              {detail && <p className={styles.detail}>{detail}</p>}
              <div className={styles.tileActions}>
                {reserved?.has(id) ? <p className={styles.status}>Déjà choisi</p> : reserved && <GiftReservation giftId={id} name={name} />}
                {url && <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${name} (nouvel onglet)`}>Produit ↗</a>}
              </div>
            </div>
          </li>;
        })}
      </ul>
    </section>

    <div className={styles.panels}>
    <section id="participer" className={styles.panel} data-clarity-mask="true">
      <h2 className="mb-4 text-2xl font-semibold">Participer à la cagnotte</h2>
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        {[
          ["Equity", process.env.BIRTHDAY_EQUITY],
          ["Illicocash", process.env.BIRTHDAY_ILLICOCASH],
          ["Wero", process.env.BIRTHDAY_WERO],
        ].map(([label, value]) => value && <div key={label}>
          <dt className="font-semibold">{label}</dt>
          <dd className="font-mono">{value}</dd>
        </div>)}
        <div><dt className="font-semibold">Virement bancaire</dt><dd><a href="/rib" className={link}>Voir le RIB</a></dd></div>
        {process.env.BIRTHDAY_STRIPE_URL && <div><dt className="font-semibold">Carte bancaire</dt><dd><a href={process.env.BIRTHDAY_STRIPE_URL} className={link}>Payer par carte sur Stripe</a></dd></div>}
      </dl>
    </section>

    <section id="message" className={styles.panel}>
      <h2 className="mb-2 text-2xl font-semibold">Laisse-moi un mot pour le 10</h2>
      <p className="mb-4 text-sm">Un souvenir, un vœu ou quelques mots. Je lirai ton message le 10 décembre.</p>
      {reserved && <EntryForm giftId={null} />}
    </section>

    </div>
    {clarityId && /^[a-z0-9]+$/i.test(clarityId) && <ClarityConsent projectId={clarityId} />}
  </div></div>;
}
