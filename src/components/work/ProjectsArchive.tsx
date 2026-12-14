"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import ProjectMediaPreview from "@/components/work/ProjectMediaPreview";
import {
  getAvailableProjectGroups,
  projectGroup,
  projectImage,
  projects,
  type Project,
} from "@/data/projects";

type ViewMode = "grid" | "list";

const STORAGE_KEY = "amy_projects_archive_state";
const PAGE_SIZE = 6;

export default function ProjectsArchive() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const availableGroups = useMemo(() => getAvailableProjectGroups(projects), []);

  const [view, setView] = useState<ViewMode>("grid");
  const [activeFilter, setActiveFilter] = useState<string>("Tous");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });

  // Restore filter and view mode from URL or sessionStorage on mount
  useEffect(() => {
    const urlView = searchParams.get("view");
    const urlCat = searchParams.get("cat");

    if (urlView === "list" || urlView === "grid") {
      setView(urlView);
    } else {
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
        if (saved.view === "list" || saved.view === "grid") setView(saved.view);
      } catch {}
    }

    if (urlCat && (urlCat === "Tous" || availableGroups.includes(urlCat as never))) {
      setActiveFilter(urlCat);
    } else {
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
        if (saved.cat && (saved.cat === "Tous" || availableGroups.includes(saved.cat))) {
          setActiveFilter(saved.cat);
        }
      } catch {}
    }
  }, [searchParams, availableGroups]);

  const updateState = (nextView: ViewMode, nextCat: string) => {
    setView(nextView);
    setActiveFilter(nextCat);
    setVisibleCount(PAGE_SIZE);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ view: nextView, cat: nextCat }));
    } catch {}
    const params = new URLSearchParams();
    if (nextView !== "grid") params.set("view", nextView);
    if (nextCat !== "Tous") params.set("cat", nextCat);
    const qs = params.toString();
    router.replace(qs ? `/projets?${qs}` : "/projets", { scroll: false });
  };

  const filtered = useMemo(() => {
    if (activeFilter === "Tous") return projects;
    return projects.filter((p) => projectGroup(p) === activeFilter);
  }, [activeFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { Tous: projects.length };
    for (const p of projects) {
      const g = projectGroup(p);
      counts[g] = (counts[g] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="shell pb-section pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))]">
      {/* En-tête */}
      <div className="mx-auto max-w-[44rem] text-center">
        <h1 className="text-display font-semibold text-ink">Projets</h1>
        <p className="mt-5 text-lead text-muted">
          Plateformes métier, sites vitrines, outils institutionnels et applications livrés en
          France, en Belgique et en RD Congo.
        </p>
      </div>

      {/* Barre de filtres + sélecteur Grille / Liste */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-border">
        <div role="tablist" aria-label="Filtrer par catégorie" className="-mb-px flex max-w-full gap-x-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
          {["Tous", ...availableGroups].map((group) => {
            const active = activeFilter === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateState(view, group)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 border-b-2 text-[0.9375rem] transition-colors ${
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                <span>{group}</span>
                <span className="tabular-nums text-muted">{filterCounts[group] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div className="mb-3 inline-flex rounded-full bg-paper p-0.5" role="group" aria-label="Mode d'affichage">
          {(
            [
              { id: "grid", label: "Grille" },
              { id: "list", label: "Liste" },
            ] as const
          ).map((mode) => {
            const active = view === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => updateState(mode.id, activeFilter)}
                aria-pressed={active}
                className={`relative min-h-[32px] rounded-full px-4 text-[0.8125rem] transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="archive-view-pill"
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode Grille (paginé par 6 pour éviter un scroll interminable) */}
      {view === "grid" ? (
        <>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, visibleCount).map((project, i) => (
            <article key={project.slug} className="group flex flex-col">
              {project.comingSoon ? (
                <div className="cursor-default">
                  <ProjectMediaPreview project={project} priority={i < 3} />
                </div>
              ) : (
                <Link href={`/projets/${project.slug}`} className="block">
                  <ProjectMediaPreview project={project} priority={i < 3} />
                </Link>
              )}

              <div className="mt-4 flex flex-1 flex-col">
                <div>
                  <h2 className="text-lg font-semibold text-ink">
                    {project.comingSoon ? (
                      <span>{project.name}</span>
                    ) : (
                      <Link
                        href={`/projets/${project.slug}`}
                        className="transition-colors group-hover:text-accent-link"
                      >
                        {project.name}
                      </Link>
                    )}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-muted">{project.tagline}</p>
                  <p className="mt-1 text-sm text-muted">
                    {project.category}, {project.year}
                  </p>
                </div>
              </div>
            </article>
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="mt-12 flex flex-col items-center gap-3">
              <p className="text-sm text-muted">
                {Math.min(visibleCount, filtered.length)} projets affichés sur {filtered.length}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="btn-outline"
                >
                  Afficher plus de projets
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Mode Liste éditoriale avec aperçu flottant sur desktop */
        <div
          className="relative mt-6"
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              setPointerPos({ x: e.clientX, y: e.clientY });
            }
          }}
          onMouseLeave={() => setHoveredProject(null)}
        >
          <div className="hidden grid-cols-12 gap-4 border-b border-border py-3 text-sm text-muted lg:grid">
            <div className="col-span-4">Projet</div>
            <div className="col-span-3">Catégorie</div>
            <div className="col-span-3">Rôle</div>
            <div className="col-span-1">Année</div>
            <div className="col-span-1 text-right">Lien</div>
          </div>

          <ul className="divide-y divide-border border-b border-border">
            {filtered.map((project) => (
              <li
                key={project.slug}
                onMouseEnter={() => {
                  if (!project.comingSoon) setHoveredProject(project);
                }}
                onMouseLeave={() => setHoveredProject(null)}
                className="group"
              >
                <div className="grid grid-cols-1 items-center gap-2 py-5 lg:grid-cols-12 lg:gap-4 lg:px-2">
                  <div className="lg:col-span-4">
                    {project.comingSoon ? (
                      <span className="text-lg font-semibold text-ink/60">{project.name}</span>
                    ) : (
                      <Link
                        href={`/projets/${project.slug}`}
                        className="text-lg font-semibold text-ink transition-colors group-hover:text-accent-link"
                      >
                        {project.name}
                      </Link>
                    )}
                    <p className="mt-0.5 text-xs text-muted lg:hidden">{project.tagline}</p>
                  </div>
                  <div className="text-sm text-muted lg:col-span-3">{project.category}</div>
                  <div className="text-sm text-muted lg:col-span-3">{project.role}</div>
                  <div className="text-sm tabular-nums text-muted lg:col-span-1">
                    {project.year}
                  </div>
                  <div className="flex items-center gap-3 lg:col-span-1 lg:justify-end">
                    {project.comingSoon ? (
                      <span className="text-xs text-muted">Bientôt</span>
                    ) : (
                      <Link
                        href={`/projets/${project.slug}`}
                        className="link text-sm"
                      >
                        Voir
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Aperçu flottant sur desktop */}
          {hoveredProject && (
            <div
              aria-hidden="true"
              style={{
                left: `${Math.min(pointerPos.x + 24, typeof window !== "undefined" ? window.innerWidth - 340 : pointerPos.x)}px`,
                top: `${Math.max(80, pointerPos.y - 110)}px`,
              }}
              className="pointer-events-none fixed z-30 hidden w-[300px] overflow-hidden rounded-lg bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)] lg:block"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
                <Image
                  src={projectImage(hoveredProject.slug, "desktop")}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-2 flex items-center justify-between px-1 text-xs">
                <span className="font-semibold text-ink">{hoveredProject.name}</span>
                <span className="text-muted">{hoveredProject.year}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
