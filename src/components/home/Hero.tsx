"use client";

import Image from "next/image";
import Link from "next/link";

import { profile } from "@/data/profile";
import { trackEvent } from "@/lib/analytics";

/**
 * apple.com product-page opening: a white canvas, one plain headline, one
 * sentence, one blue pill and one blue link. The portrait carries the page.
 */
export default function Hero() {
  return (
    <section className="bg-white pt-[calc(var(--header-h)+clamp(2.5rem,7vw,5.5rem))]">
      <div className="shell grid items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-7">
          <h1 className="text-display font-semibold text-ink">
            Je transforme vos idées en produits numériques.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lead text-muted">
            Je suis Arnold Mubuanga, développeur et chef de projet. J&apos;accompagne entreprises,
            institutions et entrepreneurs dans la création de sites, d&apos;applications et de
            plateformes sur mesure, entre la France, la Belgique et la RD Congo.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_start_project", { source: "hero" })}
              className="btn-primary"
            >
              Démarrer un projet
            </Link>
            <a href="#realisations" className="link text-[1.0625rem]">
              Voir les réalisations
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-xl bg-paper lg:max-w-none">
            <Image
              src="/assets/portraits/arnold-portrait.webp"
              alt={`Portrait d'${profile.name}`}
              fill
              priority
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
