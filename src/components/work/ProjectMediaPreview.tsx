"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { projectImage, type Project } from "@/data/projects";

// Global tracker so mobile IntersectionObserver plays only one video at a time.
let activeMobileVideo: HTMLVideoElement | null = null;

export default function ProjectMediaPreview({
  project,
  priority = false,
  sizes = "(max-width: 1023px) 100vw, 50vw",
  aspectClass = "aspect-[16/10]",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  aspectClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);

  const posterSrc = project.comingSoon
    ? "/assets/hero/globe-poster.webp"
    : projectImage(project.slug, "desktop");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setCanAutoplay(!reduced && !conn?.saveData);
  }, []);

  // Mobile viewport playback (single video at a time) when a video exists
  useEffect(() => {
    if (!project.video || !canAutoplay) return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarse) return;

    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (activeMobileVideo && activeMobileVideo !== vid) {
            activeMobileVideo.pause();
          }
          activeMobileVideo = vid;
          vid.play().catch(() => {});
        } else {
          vid.pause();
          if (activeMobileVideo === vid) activeMobileVideo = null;
        }
      },
      { threshold: 0.6 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (activeMobileVideo === vid) activeMobileVideo = null;
    };
  }, [project.video, canAutoplay]);

  const onEnter = () => {
    setHovered(true);
    if (project.video && canAutoplay && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const onLeave = () => {
    setHovered(false);
    if (project.video && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`relative w-full overflow-hidden rounded-lg bg-paper ${aspectClass}`}
    >
      {project.comingSoon ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-paper p-8 text-center">
          <p className="text-2xl font-semibold text-ink">{project.name}</p>
          <p className="mt-2 text-muted">Bientôt en ligne</p>
        </div>
      ) : (
        <>
          <Image
            src={posterSrc}
            alt={`Aperçu de ${project.name}`}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover object-top transition-transform duration-700 ease-expo ${
              hovered ? "scale-[1.03]" : "scale-100"
            }`}
          />

          {project.video && (
            <video
              ref={videoRef}
              src={project.video}
              poster={posterSrc}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </>
      )}

    </div>
  );
}
