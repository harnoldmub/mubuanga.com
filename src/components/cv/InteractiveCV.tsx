"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { MonogramAMY } from "@/components/ui/Icons";
import {
  aboutParagraphs,
  experiences,
  languages,
  profile,
  references,
  stack,
  ventures,
} from "@/data/profile";
import { projectImage, publishedProjects, type Project } from "@/data/projects";

type AppId =
  | "profil"
  | "experiences"
  | "formation"
  | "competences"
  | "projets"
  | "dizayna"
  | "photos"
  | "contact";

type WindowState = {
  id: AppId;
  title: string;
  open: boolean;
  minimized: boolean;
  z: number;
  x: number;
  y: number;
  w: number;
  h: number;
};

type AppMeta = {
  id: AppId | "linkedin" | "github" | "download";
  label: string;
  icon: string;
  externalHref?: string;
};

const APPS: readonly AppMeta[] = [
  { id: "profil", label: "Profil", icon: "/assets/os-icons/profil.png" },
  { id: "experiences", label: "Expériences", icon: "/assets/os-icons/experiences.png" },
  { id: "formation", label: "Formation", icon: "/assets/os-icons/formation.png" },
  { id: "competences", label: "Compétences", icon: "/assets/os-icons/competences.png" },
  { id: "projets", label: "Projets", icon: "/assets/os-icons/projets.png" },
  { id: "dizayna", label: "DIZAYNA", icon: "/assets/os-icons/dizayna.png?v=2" },
  { id: "photos", label: "Photos", icon: "/assets/os-icons/photos.png" },
  { id: "contact", label: "Contact", icon: "/assets/os-icons/contact.png" },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "/assets/os-icons/linkedin.png",
    externalHref: profile.linkedin,
  },
  {
    id: "github",
    label: "GitHub",
    icon: "/assets/os-icons/github.png",
    externalHref: profile.github,
  },
  { id: "download", label: "CV (PDF)", icon: "/assets/os-icons/cv.png" },
];

const SITE_ROUTES = [
  { href: "/", label: "Accueil" },
  { href: "/projets", label: "Projets" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Démarrer un projet" },
  { href: "/carte", label: "Carte de visite" },
] as const;

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  profil: {
    id: "profil",
    title: "Profil — Arnold Mubuanga",
    open: true,
    minimized: false,
    z: 3,
    x: 64,
    y: 72,
    w: 500,
    h: 440,
  },
  experiences: {
    id: "experiences",
    title: "Expériences professionnelles",
    open: true,
    minimized: false,
    z: 2,
    x: 590,
    y: 88,
    w: 540,
    h: 460,
  },
  formation: {
    id: "formation",
    title: "Formation & Langues",
    open: false,
    minimized: false,
    z: 1,
    x: 140,
    y: 120,
    w: 460,
    h: 360,
  },
  competences: {
    id: "competences",
    title: "Compétences & Stack",
    open: false,
    minimized: false,
    z: 1,
    x: 200,
    y: 130,
    w: 500,
    h: 380,
  },
  projets: {
    id: "projets",
    title: "Réalisations sélectionnées",
    open: false,
    minimized: false,
    z: 1,
    x: 220,
    y: 86,
    w: 640,
    h: 490,
  },
  dizayna: {
    id: "dizayna",
    title: "DIZAYNA & Entrepreneuriat",
    open: false,
    minimized: false,
    z: 1,
    x: 300,
    y: 115,
    w: 500,
    h: 400,
  },
  photos: {
    id: "photos",
    title: "Photos",
    open: false,
    minimized: false,
    z: 1,
    x: 360,
    y: 105,
    w: 440,
    h: 440,
  },
  contact: {
    id: "contact",
    title: "Démarrer un projet",
    open: false,
    minimized: false,
    z: 1,
    x: 410,
    y: 125,
    w: 460,
    h: 390,
  },
};

function ProjectsAppBody() {
  const [selected, setSelected] = useState<Project | null>(null);

  if (selected) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
          >
            <span>Tous les projets</span>
          </button>
          <span className="text-xs tabular-nums text-muted">
            {selected.category}, {selected.year}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden border border-border bg-paper">
          <Image
            src={projectImage(selected.slug, "desktop")}
            alt={selected.name}
            fill
            sizes="560px"
            className="object-cover object-top"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-ink">{selected.name}</h3>
          <p className="mt-1 text-sm text-ink/85">{selected.summary}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {selected.stack.map((tech) => (
            <span
              key={tech}
              className="border border-border bg-paper px-2.5 py-1 text-[11px] font-medium text-ink"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <Link href={`/projets/${selected.slug}`} className="btn-primary text-xs">
            <span>Étude de cas complète</span>
          </Link>
          <Link href={`/contact?project=${selected.slug}`} className="btn-outline text-xs">
            <span>Projet similaire</span>
          </Link>
          {selected.url && (
            <a
              href={selected.url}
              target="_blank"
              rel="noreferrer"
              className="btn-outline text-xs"
            >
              <span>Site</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="eyebrow">{publishedProjects.length} réalisations</p>
        <Link
          href="/projets"
          className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent"
        >
          <span>Ouvrir l&apos;archive</span>
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {publishedProjects.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setSelected(p)}
            className="group block border border-border bg-paper p-2 text-left transition-colors hover:border-ink"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
              <Image
                src={projectImage(p.slug, "desktop")}
                alt={p.name}
                fill
                sizes="260px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1 text-xs">
              <span className="truncate font-semibold text-ink group-hover:text-accent">
                {p.name}
              </span>
              <span className="shrink-0 text-muted">{p.year}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function AppBody({
  id,
  onOpenApp,
}: {
  id: AppId;
  onOpenApp: (target: AppId) => void;
}) {
  switch (id) {
    case "profil":
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-4 border-b border-border pb-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-border bg-paper">
              <Image
                src="/assets/portraits/arnold-portrait.webp"
                alt={profile.name}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ink">{profile.name}</h2>
              <p className="text-xs text-muted">{profile.role}</p>
              <p className="mt-1 text-xs font-medium text-ink">{profile.availability}</p>
            </div>
          </div>
          {aboutParagraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed text-ink/85">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => onOpenApp("projets")}
              className="btn-outline px-3 py-2 text-xs"
            >
              Voir mes projets
            </button>
            <button
              type="button"
              onClick={() => onOpenApp("contact")}
              className="btn-primary px-3 py-2 text-xs"
            >
              Démarrer un projet
            </button>
            <Link href="/a-propos" className="btn-outline px-3 py-2 text-xs">
              Page À propos</Link>
          </div>
        </div>
      );

    case "experiences":
      return (
        <div className="divide-y divide-border">
          {experiences.map((exp) => (
            <div key={exp.company + exp.period} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-ink">{exp.company}</h3>
                <span className="text-xs font-medium tabular-nums text-accent">{exp.period}</span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-muted">{exp.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">{exp.summary}</p>
              <ul className="mt-2.5 space-y-1">
                {exp.highlights.map((h) => (
                  <li key={h} className="text-xs text-muted">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "formation":
      return (
        <div className="space-y-6">
          <div>
            <p className="eyebrow">Parcours académique & R&D</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/85">
              Formation d&apos;ingénieur en développement logiciel complétée par un parcours en
              alternance puis en CDI au sein de l&apos;équipe R&D NETVIBES chez Dassault Systèmes
              (2018 – 2024).
            </p>
          </div>
          <div className="border-t border-border pt-4">
            <p className="eyebrow">Langues</p>
            <ul className="mt-3 space-y-2">
              {languages.map((l) => (
                <li
                  key={l.name}
                  className="flex justify-between border-b border-border pb-2 text-sm"
                >
                  <span className="font-medium text-ink">{l.name}</span>
                  <span className="text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "competences":
      return (
        <div className="space-y-5">
          <div>
            <p className="eyebrow">Technologies & Outils</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-border bg-paper px-3 py-1.5 text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-4">
            <p className="eyebrow">Écosystèmes & Références</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {references.map((ref) => (
                <span
                  key={ref}
                  className="border border-border bg-white px-3 py-1.5 text-xs text-muted"
                >
                  {ref}
                </span>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-accent"
            >
              <span>Voir toutes mes expertises</span>
            </Link>
          </div>
        </div>
      );

    case "projets":
      return <ProjectsAppBody />;

    case "dizayna": {
      const products = ventures.filter((v) => v.name !== "DIZAYNA");
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-border bg-white p-1.5">
                <Image
                  src="/assets/brand/logo-dizayna.png"
                  alt="DIZAYNA"
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <h3 className="text-base font-semibold text-ink">DIZAYNA</h3>
                <p className="text-xs text-muted">Studio digital & agence produit</p>
              </div>
            </div>
            <a
              href="https://dizayna.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-border bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <span>dizayna.com</span>
            </a>
          </div>

          <p className="text-sm leading-relaxed text-ink/85">
            Conception de sites premium, plateformes métier, applications web & mobiles et
            solutions d&apos;automatisation entre la France, la Belgique et la RDC.
          </p>

          <div>
            <p className="eyebrow mb-2">Produits & studios développés</p>
            <ul className="divide-y divide-border border-t border-border">
              {products.map((v) => (
                <li key={v.name} className="py-3">
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink group-hover:text-accent">
                        {v.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{v.body}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }

    case "photos":
      return (
        <div className="space-y-3">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-paper">
            <Image
              src="/assets/portraits/arnold-portrait.webp"
              alt={profile.name}
              fill
              sizes="420px"
              className="object-cover object-top"
            />
          </div>
          <p className="text-xs text-muted">Arnold Mubuanga Yate — Portrait éditorial</p>
        </div>
      );

    case "contact":
      return (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-ink/85">
            Vous avez un projet de site, d&apos;application, de logiciel de gestion ou
            d&apos;automatisation ? Démarrez votre demande en moins d&apos;une minute.
          </p>
          <div className="flex flex-col gap-2.5">
            <Link href="/contact" className="btn-accent w-full justify-between">
              <span>Démarrer un projet</span>
            </Link>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline w-full justify-between"
            >
              <span>WhatsApp {profile.whatsappDisplay}</span>
            </a>
            <a href={`mailto:${profile.email}`} className="btn-outline w-full justify-between">
              <span>{profile.email}</span>
            </a>
            <Link href="/carte" className="btn-outline w-full justify-between">
              <span>Carte de visite numérique</span>
            </Link>
          </div>
        </div>
      );
  }
}

export default function InteractiveCV() {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(5);
  const [mobileOpenApp, setMobileOpenApp] = useState<AppId | null>(null);
  const [classicMode, setClassicMode] = useState(false);
  const [openMenu, setOpenMenu] = useState<"os" | "nav" | "windows" | null>(null);
  const [clock, setClock] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const panDragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const dragRef = useRef<{
    id: AppId;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(now),
      );
      setDateStr(
        new Intl.DateTimeFormat("fr-FR", {
          weekday: "long",
          day: "numeric",
          month: "long",
        }).format(now),
      );
    };
    update();
    const t = window.setInterval(update, 15_000);
    return () => window.clearInterval(t);
  }, []);

  const focusWindow = (id: AppId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: true, minimized: false, z: nextZ },
    }));
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false },
    }));
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true },
    }));
  };

  const openAllWindows = () => {
    let z = topZ;
    setWindows((prev) => {
      const next = { ...prev };
      (Object.keys(next) as AppId[]).forEach((k) => {
        z += 1;
        next[k] = { ...next[k], open: true, minimized: false, z };
      });
      return next;
    });
    setTopZ(z);
    setOpenMenu(null);
  };

  const closeAllWindows = () => {
    setWindows((prev) => {
      const next = { ...prev };
      (Object.keys(next) as AppId[]).forEach((k) => {
        next[k] = { ...next[k], open: false };
      });
      return next;
    });
    setOpenMenu(null);
  };

  const resetWindows = () => {
    setWindows(INITIAL_WINDOWS);
    setTopZ(5);
    setPan({ x: 0, y: 0 });
    setZoom(1);
    setOpenMenu(null);
  };

  const zoomAt = (nextZoomRaw: number, clientX?: number, clientY?: number) => {
    const nextZoom = Math.max(0.35, Math.min(1.8, Number(nextZoomRaw.toFixed(2))));
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || clientX === undefined || clientY === undefined) {
      setZoom(nextZoom);
      return;
    }
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    const ratio = nextZoom / zoom;
    setPan((p) => ({
      x: cx - (cx - p.x) * ratio,
      y: cy - (cy - p.y) * ratio,
    }));
    setZoom(nextZoom);
  };

  const fitAllWindows = () => {
    const openWins = (Object.values(windows) as WindowState[]).filter(
      (w) => w.open && !w.minimized,
    );
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || openWins.length === 0) {
      setPan({ x: 0, y: 0 });
      setZoom(1);
      return;
    }
    const minX = Math.min(...openWins.map((w) => w.x));
    const minY = Math.min(...openWins.map((w) => w.y));
    const maxX = Math.max(...openWins.map((w) => w.x + w.w));
    const maxY = Math.max(...openWins.map((w) => w.y + w.h));
    const bw = maxX - minX;
    const bh = maxY - minY;
    const pad = 80;
    const nextZoom = Math.max(
      0.35,
      Math.min(1, (rect.width - pad) / bw, (rect.height - pad) / bh),
    );
    setZoom(Number(nextZoom.toFixed(2)));
    setPan({
      x: (rect.width - bw * nextZoom) / 2 - minX * nextZoom,
      y: (rect.height - bh * nextZoom) / 2 - minY * nextZoom,
    });
  };

  const onAppClick = (app: AppMeta) => {
    setOpenMenu(null);
    if (app.externalHref || app.id === "linkedin" || app.id === "github") {
      if (app.externalHref) {
        window.open(app.externalHref, "_blank", "noopener,noreferrer");
      }
      return;
    }
    if (app.id === "download") {
      setClassicMode(true);
      window.setTimeout(() => window.print(), 180);
      return;
    }
    focusWindow(app.id);
    setMobileOpenApp(app.id);
  };

  // Pointer dragging for Miro infinite canvas + unbounded windows
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const pd = panDragRef.current;
      if (pd) {
        setPan({
          x: pd.origX + (e.clientX - pd.startX),
          y: pd.origY + (e.clientY - pd.startY),
        });
        return;
      }
      const d = dragRef.current;
      if (!d) return;
      const dx = (e.clientX - d.startX) / zoom;
      const dy = (e.clientY - d.startY) / zoom;
      setWindows((prev) => ({
        ...prev,
        [d.id]: {
          ...prev[d.id],
          x: d.origX + dx,
          y: d.origY + dy,
        },
      }));
    };
    const onUp = () => {
      dragRef.current = null;
      panDragRef.current = null;
      setIsPanning(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpenApp(null);
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoom]);

  if (classicMode) {
    return (
      <div className="min-h-screen bg-paper px-gutter py-10 text-ink">
        <div className="mx-auto max-w-[820px] border border-border bg-white p-8 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6 print:hidden">
            <button
              type="button"
              onClick={() => setClassicMode(false)}
              className="btn-outline"
            >
              Revenir à l&apos;expérience OS
            </button>
            <div className="flex gap-3">
              <button type="button" onClick={() => window.print()} className="btn-primary">
                Imprimer / PDF
              </button>
              <Link href="/" className="btn-outline">
                Portfolio</Link>
            </div>
          </div>

          <header className="mt-6 border-b border-border pb-6">
            <h1 className="text-3xl font-semibold tracking-[-0.03em]">{profile.name}</h1>
            <p className="mt-1 text-base text-muted">{profile.role}</p>
            <p className="mt-2 text-xs text-muted">
              {profile.email}, {profile.whatsappDisplay}, Bruxelles, Lille, Kinshasa
            </p>
          </header>

          <section className="mt-6 space-y-3">
            <h2 className="eyebrow">Profil</h2>
            {aboutParagraphs.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-ink/85">
                {p}
              </p>
            ))}
          </section>

          <section className="mt-8 space-y-4 border-t border-border pt-6">
            <h2 className="eyebrow">Expériences</h2>
            {experiences.map((exp) => (
              <div key={exp.company + exp.period} className="pb-3">
                <div className="flex justify-between gap-4">
                  <strong className="text-sm font-semibold">{exp.company}</strong>
                  <span className="text-xs tabular-nums text-muted">{exp.periodLabel}</span>
                </div>
                <p className="text-xs text-muted">{exp.role}</p>
                <p className="mt-1 text-sm text-ink/85">{exp.summary}</p>
              </div>
            ))}
          </section>

          <section className="mt-8 border-t border-border pt-6">
            <h2 className="eyebrow">Compétences</h2>
            <p className="mt-2 text-sm text-ink/85">{stack.join(", ")}</p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-paper text-ink select-none">
      {/* ================= DESKTOP macOS EXPERIENCE (md+) ================= */}
      <div className="hidden h-full w-full flex-col md:flex">
        {/* Barre supérieure macOS avec menus complets */}
        <header className="relative z-50 flex h-9 shrink-0 items-center justify-between border-b border-border bg-white/95 px-4 text-xs backdrop-blur-md">
          <div className="flex items-center gap-1">
            {/* Menu Arnold OS */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === "os" ? null : "os"))}
                className={`inline-flex items-center gap-2 rounded-xs px-2.5 py-1 font-semibold transition-colors ${
                  openMenu === "os" ? "bg-ink text-white" : "text-ink hover:bg-paper"
                }`}
              >
                <MonogramAMY className="h-3.5 w-3.5" />
                <span>Arnold OS</span>
              </button>
              {openMenu === "os" && (
                <div className="absolute left-0 top-8 z-50 w-56 border border-ink bg-white py-1 shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      focusWindow("profil");
                      setOpenMenu(null);
                    }}
                    className="block w-full px-3 py-2 text-left text-xs hover:bg-paper"
                  >
                    À propos d&apos;Arnold
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      focusWindow("dizayna");
                      setOpenMenu(null);
                    }}
                    className="block w-full px-3 py-2 text-left text-xs hover:bg-paper"
                  >
                    DIZAYNA & Produits
                  </button>
                  <div className="my-1 border-t border-border" />
                  <button
                    type="button"
                    onClick={() => {
                      setClassicMode(true);
                      setOpenMenu(null);
                    }}
                    className="block w-full px-3 py-2 text-left text-xs hover:bg-paper"
                  >
                    Vue accessible / PDF
                  </button>
                </div>
              )}
            </div>

            {/* Menu Navigation complète du site */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === "nav" ? null : "nav"))}
                className={`rounded-xs px-2.5 py-1 font-medium transition-colors ${
                  openMenu === "nav" ? "bg-ink text-white" : "text-ink hover:bg-paper"
                }`}
              >
                Navigation
              </button>
              {openMenu === "nav" && (
                <div className="absolute left-0 top-8 z-50 w-56 border border-ink bg-white py-1 shadow-lg">
                  {SITE_ROUTES.map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3 py-2 text-xs text-ink hover:bg-paper"
                    >
                      <span>{r.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Menu Fenêtres */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === "windows" ? null : "windows"))}
                className={`rounded-xs px-2.5 py-1 font-medium transition-colors ${
                  openMenu === "windows" ? "bg-ink text-white" : "text-ink hover:bg-paper"
                }`}
              >
                Fenêtres
              </button>
              {openMenu === "windows" && (
                <div className="absolute left-0 top-8 z-50 w-56 border border-ink bg-white py-1 shadow-lg">
                  <button
                    type="button"
                    onClick={openAllWindows}
                    className="block w-full px-3 py-2 text-left text-xs hover:bg-paper"
                  >
                    Tout ouvrir
                  </button>
                  <button
                    type="button"
                    onClick={closeAllWindows}
                    className="block w-full px-3 py-2 text-left text-xs hover:bg-paper"
                  >
                    Tout fermer
                  </button>
                  <button
                    type="button"
                    onClick={resetWindows}
                    className="block w-full px-3 py-2 text-left text-xs hover:bg-paper"
                  >
                    Réinitialiser l&apos;espace
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Raccourcis rapides à droite */}
          <div className="flex items-center gap-4">
            <nav aria-label="Raccourcis portfolio" className="hidden items-center gap-3 lg:flex">
              <Link href="/" className="text-muted hover:text-ink">
                Accueil
              </Link>
              <Link href="/projets" className="text-muted hover:text-ink">
                Projets
              </Link>
              <Link href="/services" className="text-muted hover:text-ink">
                Services
              </Link>
              <Link href="/a-propos" className="text-muted hover:text-ink">
                À propos
              </Link>
              <Link href="/contact" className="font-medium text-accent hover:underline">
                Devis</Link>
            </nav>
            <span className="h-3 w-px bg-border hidden lg:inline-block" />
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-accent"
            >
              <span>Retour au portfolio</span>
            </Link>
            <span className="tabular-nums font-medium text-ink">
              {dateStr}, {clock}
            </span>
          </div>
        </header>

        {/* Espace de travail infini type Miro (pan + zoom) */}
        <div
          ref={canvasRef}
          onClick={() => openMenu && setOpenMenu(null)}
          onPointerDown={(e) => {
            if (e.target !== e.currentTarget && !(e.target as HTMLElement).dataset.canvasLayer) {
              return;
            }
            setIsPanning(true);
            panDragRef.current = {
              startX: e.clientX,
              startY: e.clientY,
              origX: pan.x,
              origY: pan.y,
            };
          }}
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              const delta = -e.deltaY * 0.004;
              zoomAt(zoom + delta, e.clientX, e.clientY);
            } else {
              setPan((p) => ({
                x: p.x - e.deltaX,
                y: p.y - e.deltaY,
              }));
            }
          }}
          className={`relative flex-1 overflow-hidden ${isPanning ? "cursor-grabbing" : "cursor-grab"}`}
          style={{
            backgroundImage: "radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px)",
            backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          <div
            data-canvas-layer="true"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: "0 0",
            }}
            className="absolute inset-0"
          >
          <AnimatePresence>
            {(Object.values(windows) as WindowState[]).map((win) => {
              if (!win.open || win.minimized) return null;
              return (
                <motion.section
                  key={win.id}
                  aria-label={win.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                  onPointerDown={() => focusWindow(win.id)}
                  style={{
                    left: `${win.x}px`,
                    top: `${win.y}px`,
                    width: `${win.w}px`,
                    maxHeight: `${win.h}px`,
                    zIndex: win.z,
                  }}
                  className="absolute flex flex-col overflow-hidden border border-ink bg-white shadow-[0_14px_38px_rgba(16,16,16,0.12)]"
                >
                  <div
                    onPointerDown={(e) => {
                      if ((e.target as HTMLElement).closest("button")) return;
                      focusWindow(win.id);
                      dragRef.current = {
                        id: win.id,
                        startX: e.clientX,
                        startY: e.clientY,
                        origX: win.x,
                        origY: win.y,
                      };
                    }}
                    className="flex h-9 shrink-0 cursor-grab items-center justify-between border-b border-border bg-paper px-3 active:cursor-grabbing"
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => closeWindow(win.id)}
                        aria-label={`Fermer ${win.title}`}
                        className="h-3 w-3 rounded-full bg-[#FF5F56] transition-opacity hover:opacity-80"
                      />
                      <button
                        type="button"
                        onClick={() => minimizeWindow(win.id)}
                        aria-label={`Réduire ${win.title}`}
                        className="h-3 w-3 rounded-full bg-[#FFBD2E] transition-opacity hover:opacity-80"
                      />
                      <span className="ml-2 text-xs font-medium text-ink">{win.title}</span>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 select-text">
                    <AppBody id={win.id} onOpenApp={focusWindow} />
                  </div>
                </motion.section>
              );
            })}
          </AnimatePresence>
          </div>

          {/* Contrôles Miro (zoom, recentrage, aide) */}
          <div className="pointer-events-auto absolute bottom-4 right-4 z-40 flex items-center gap-1 border border-border bg-white/95 px-2 py-1 text-xs backdrop-blur-md">
            <button
              type="button"
              onClick={() => zoomAt(zoom - 0.15)}
              aria-label="Dézoomer"
              className="px-2 py-1 font-medium text-ink hover:bg-paper"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => {
                setPan({ x: 0, y: 0 });
                setZoom(1);
              }}
              title="Réinitialiser à 100%"
              className="min-w-[48px] px-1.5 py-1 text-center font-medium tabular-nums text-ink hover:bg-paper"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => zoomAt(zoom + 0.15)}
              aria-label="Zoomer"
              className="px-2 py-1 font-medium text-ink hover:bg-paper"
            >
              +
            </button>
            <span className="mx-1 h-3.5 w-px bg-border" />
            <button
              type="button"
              onClick={fitAllWindows}
              className="px-2 py-1 font-medium text-muted hover:bg-paper hover:text-ink"
            >
              Tout cadrer
            </button>
          </div>
        </div>

        {/* Dock animé avec icônes PNG */}
        <div className="z-50 flex justify-center pb-3 pt-1">
          <div className="flex items-center gap-2 border border-border bg-white/95 px-3 py-2 backdrop-blur-md">
            {APPS.map((app) => {
              const win =
                app.id !== "linkedin" && app.id !== "github" && app.id !== "download"
                  ? windows[app.id]
                  : null;
              const isOpen = Boolean(win?.open && !win?.minimized);

              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => onAppClick(app)}
                  aria-label={app.label}
                  className="group relative flex flex-col items-center px-1 py-1 transition-transform duration-200 ease-expo hover:-translate-y-1.5"
                >
                  <Image
                    src={app.icon}
                    alt=""
                    width={42}
                    height={42}
                    className="h-[42px] w-[42px] rounded-md object-contain"
                  />
                  <span className="mt-1 text-[10px] font-medium text-muted group-hover:text-ink">
                    {app.label}
                  </span>
                  {isOpen && (
                    <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-accent" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= MOBILE iPhone EXPERIENCE (< md) ================= */}
      <div className="flex h-full w-full flex-col justify-between bg-paper px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 md:hidden">
        {/* Barre d'état iPhone */}
        <div className="flex items-center justify-between px-2 text-xs font-semibold text-ink">
          <span className="tabular-nums">{clock}</span>
          <Link href="/" className="text-[11px] font-medium text-accent">
            Portfolio
          </Link>
        </div>

        {/* Widget de présentation + grille d'applications PNG */}
        <div className="my-auto space-y-5 overflow-y-auto py-3">
          <div className="rounded-lg bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between">
              <p className="text-xs capitalize text-muted">{dateStr}</p>
            </div>
            <h1 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink">
              {profile.name}
            </h1>
            <p className="mt-1 text-xs text-muted">
              Développeur et chef de projet, Bruxelles, Lille, Kinshasa
            </p>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3 text-[11px]">
              {SITE_ROUTES.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="border border-border bg-paper px-2.5 py-1 font-medium text-ink"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {APPS.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onAppClick(app)}
                className="flex flex-col items-center gap-1.5 active:scale-95"
              >
                <Image
                  src={app.icon}
                  alt=""
                  width={54}
                  height={54}
                  className="h-[54px] w-[54px] rounded-lg object-contain"
                />
                <span className="truncate text-[11px] font-medium text-ink">{app.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dock inférieur iPhone */}
        <div className="grid grid-cols-4 gap-2 rounded-lg bg-white p-2 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
          <button
            type="button"
            onClick={() => setMobileOpenApp("profil")}
            className="min-h-[44px] text-xs font-medium text-ink"
          >
            Profil
          </button>
          <button
            type="button"
            onClick={() => setMobileOpenApp("projets")}
            className="min-h-[44px] text-xs font-medium text-ink"
          >
            Projets
          </button>
          <Link
            href="/contact"
            className="flex min-h-[44px] items-center justify-center bg-ink text-xs font-medium text-white"
          >
            Contact
          </Link>
          <Link
            href="/"
            className="flex min-h-[44px] items-center justify-center text-xs font-medium text-muted"
          >
            Accueil
          </Link>
        </div>

        {/* Feuille d'application mobile ouverte avec geste swipe-down iOS */}
        <AnimatePresence>
          {mobileOpenApp && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.32 }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.35 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 110 || info.velocity.y > 420) {
                  setMobileOpenApp(null);
                }
              }}
              className="fixed inset-0 z-50 flex flex-col bg-white"
            >
              <div className="flex flex-col items-center border-b border-border bg-paper px-4 pb-3 pt-2">
                <span aria-hidden="true" className="mb-2 h-1 w-9 rounded-full bg-border" />
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-semibold text-ink">
                    {windows[mobileOpenApp].title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpenApp(null)}
                    className="min-h-[40px] px-3 text-xs font-semibold text-accent"
                  >
                    Fermer ✕
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-5 select-text">
                <AppBody id={mobileOpenApp} onOpenApp={(t) => setMobileOpenApp(t)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
