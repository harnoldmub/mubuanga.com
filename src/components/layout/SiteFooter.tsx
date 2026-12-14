"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { WhatsAppIcon } from "@/components/ui/Icons";
import LiveClocks from "@/components/ui/LiveClocks";
import { profile } from "@/data/profile";
import { trackEvent } from "@/lib/analytics";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname === "/cv" || pathname.startsWith("/carte")) return null;

  return (
    <footer>
      {/* Closing call to action, on black like apple.com's pro pages */}
      <section className="on-dark bg-black py-24 text-center text-white lg:py-32">
        <div className="shell">
          <h2 className="text-display font-semibold text-white">Et si on travaillait ensemble&nbsp;?</h2>
          <p className="mx-auto mt-5 max-w-[34rem] text-lead text-muted-dark">
            Parlez-moi de votre idée. Je vous aiderai à définir la meilleure manière de la
            réaliser.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_start_project", { source: "footer" })}
              className="btn-primary"
            >
              Démarrer mon projet
            </Link>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
              className="link inline-flex items-center gap-2 text-[1.0625rem]"
            >
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* apple.com footer: light grey, small type, plain columns */}
      <div className="bg-paper pb-28 pt-10 text-[0.75rem] leading-[1.35] text-muted md:pb-10">
        <div className="shell">
          <div className="grid gap-8 border-b border-border pb-8 sm:grid-cols-3">
            <div>
              <p className="font-semibold text-ink">Contact</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    onClick={() => trackEvent("email_click", { source: "footer" })}
                    className="hover:text-ink hover:underline"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${profile.phone}`} className="hover:text-ink hover:underline">
                    {profile.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-ink">Réseaux</p>
              <ul className="mt-3 space-y-2">
                {[
                  { label: "LinkedIn", href: profile.linkedin },
                  { label: "GitHub", href: profile.github },
                  { label: "Instagram", href: profile.instagramUrl },
                ].map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noreferrer" className="hover:text-ink hover:underline">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-ink">Heure locale</p>
              <div className="mt-3">
                <LiveClocks />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright © {new Date().getFullYear()} Arnold Mubuanga Yate. Tous droits réservés.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/mentions-legales" className="hover:text-ink hover:underline">
                Mentions légales
              </Link>
              <Link href="/confidentialite" className="hover:text-ink hover:underline">
                Confidentialité
              </Link>
              <Link href="/cv" className="hover:text-ink hover:underline">
                CV interactif
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
