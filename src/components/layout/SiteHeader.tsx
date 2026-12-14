"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { MonogramAMY } from "@/components/ui/Icons";
import { nav } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export default function SiteHeader() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  // Masquer sur le formulaire plein écran, le CV OS et la carte de visite
  const hideChrome =
    pathname === "/contact" || pathname === "/cv" || pathname.startsWith("/carte");

  useEffect(() => {
    if (hideChrome) return;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 110 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideChrome]);

  if (hideChrome) return null;

  return (
    <header
      className={`glass fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-expo ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "border-b border-black/10" : "border-b border-transparent"}`}
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-ink"
          aria-label="Arnold Mubuanga, accueil"
        >
          <MonogramAMY className="h-6 w-6 shrink-0" />
          <span className="text-[0.875rem] font-semibold">Arnold Mubuanga</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.8125rem] transition-colors duration-200 ${
                  active ? "text-ink" : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          onClick={() => trackEvent("cta_start_project", { source: "header" })}
          className="hidden min-h-[30px] items-center rounded-full bg-accent px-3.5 py-1 text-[0.8125rem] text-white transition-colors hover:bg-accent-hover sm:inline-flex"
        >
          Parlons de votre projet
        </Link>
      </div>
    </header>
  );
}
