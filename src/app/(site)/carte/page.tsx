import type { Metadata } from "next";
import Image from "next/image";
import QRCode from "qrcode";

import { WhatsAppIcon } from "@/components/ui/Icons";
import ShareLink from "@/components/ui/ShareLink";
import { profile } from "@/data/profile";
import { buildMetadata, siteUrl } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Carte de visite",
  description: "Carte de visite numérique d'Arnold Mubuanga Yate.",
  path: "/carte",
  noIndex: true,
});

const CHANNELS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "WhatsApp", value: profile.whatsappDisplay, href: profile.whatsappUrl, whatsapp: true },
  { label: "Téléphone", value: profile.phoneDisplay, href: `tel:${profile.phone}` },
  { label: "LinkedIn", value: "arnold-mubuanga-yate", href: profile.linkedin },
  { label: "Instagram", value: `@${profile.instagram}`, href: profile.instagramUrl },
  { label: "Site", value: "mubuanga.com", href: siteUrl },
] as const;

export default async function CartePage() {
  const cardUrl = `${siteUrl}/carte`;
  const qr = await QRCode.toString(cardUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 0,
    color: { dark: "#1D1D1F", light: "#FFFFFF" },
  });

  return (
    <section className="min-h-[100dvh] bg-paper py-10">
      <div className="mx-auto w-full max-w-[36rem] px-gutter">
        {/* Carte portrait éditoriale */}
        <div className="overflow-hidden rounded-xl bg-white">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper">
            <Image
              src="/assets/portraits/arnold-portrait.webp"
              alt={`Portrait d'${profile.name}`}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 36rem"
              className="object-cover object-[50%_12%]"
            />
          </div>

          <div className="px-3 pb-3 pt-5">
            <h1 className="mt-2 text-[clamp(1.9rem,8vw,2.75rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">
              Arnold Mubuanga Yate
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">{profile.role}</p>
          </div>
        </div>

        {/* Action principale : vCard */}
        <a
          href="/carte/vcard"
          download="arnold-mubuanga-yate.vcf"
          className="btn-primary mt-6 w-full justify-center"
        >
          <span>Ajouter à mes contacts</span>
        </a>

        {/* Canaux de contact */}
        <ul className="mt-8 divide-y divide-border overflow-hidden rounded-xl bg-white">
          {CHANNELS.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex min-h-[4.25rem] items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-paper"
              >
                <span className="flex flex-col gap-0.5">
                  <span className="eyebrow">{channel.label}</span>
                  <span className="inline-flex items-center gap-2 text-base font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
                    {"whatsapp" in channel && channel.whatsapp && (
                      <WhatsAppIcon className="h-4 w-4 text-accent" />
                    )}
                    {channel.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* QR code */}
        <div className="mt-8 flex items-center gap-5 rounded-xl bg-white p-4">
          <div
            role="img"
            aria-label={`QR code vers ${cardUrl.replace(/^https?:\/\//, "")}`}
            className="w-28 shrink-0 rounded-sm bg-white p-2 sm:w-32 [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: qr }}
          />
          <div>
            <p className="font-medium text-ink">Scannez pour ouvrir ma carte</p>
            <p className="mt-1 text-sm text-muted">{cardUrl.replace(/^https?:\/\//, "")}</p>
          </div>
        </div>

        {/* Partage */}
        <ShareLink url={cardUrl} />
      </div>
    </section>
  );
}
