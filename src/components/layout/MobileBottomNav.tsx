"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/ui/Icons";
import { profile } from "@/data/profile";
import { trackEvent } from "@/lib/analytics";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const hideNav =
    pathname === "/contact" || pathname === "/cv" || pathname.startsWith("/carte");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (hideNav) return null;

  const isHome = pathname === "/";
  const isProjects = pathname.startsWith("/projets");

  const tab = (active: boolean) =>
    `flex min-h-[44px] flex-1 items-center justify-center text-[0.8125rem] transition-colors ${
      active ? "text-accent" : "text-ink/70"
    }`;

  return (
    <>
      {/* Floating translucent tab bar, iOS style */}
      <nav
        aria-label="Navigation mobile"
        className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 md:hidden"
      >
        <div className="glass mx-auto flex max-w-md items-center gap-1 rounded-full border border-black/10 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
          <Link href="/" aria-current={isHome ? "page" : undefined} className={tab(isHome)}>
            Accueil
          </Link>
          <Link href="/projets" aria-current={isProjects ? "page" : undefined} className={tab(isProjects)}>
            Projets
          </Link>
          <Link
            href="/contact"
            onClick={() => trackEvent("cta_start_project", { source: "mobile_bottom_nav" })}
            className="flex min-h-[40px] items-center justify-center rounded-full bg-accent px-4 text-[0.8125rem] text-white active:scale-[0.97]"
          >
            Mon projet
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-fullscreen-menu"
            className={tab(menuOpen)}
          >
            Menu
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-white px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-4 text-ink md:hidden"
        >
          <div>
            <div className="flex items-center justify-between pb-6">
              <span className="text-[0.875rem] font-semibold">Arnold Mubuanga</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] px-2 text-[0.9375rem] text-accent"
              >
                Fermer
              </button>
            </div>

            <ul className="space-y-1">
              {[
                { href: "/", label: "Accueil" },
                { href: "/projets", label: "Projets" },
                { href: "/services", label: "Services" },
                { href: "/a-propos", label: "À propos" },
                { href: "/cv", label: "CV interactif" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[52px] items-center text-[1.75rem] font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 space-y-3 border-t border-border pt-6">
            <Link
              href="/contact"
              onClick={() => {
                trackEvent("cta_start_project", { source: "mobile_menu" });
                setMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              Démarrer un projet
            </Link>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "mobile_menu" })}
              className="btn-outline w-full"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
