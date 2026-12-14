"use client";

import { useEffect, useRef, useState } from "react";

export default function RevealLines({
  lines,
  immediate = false,
  delay = 0,
  className = "",
}: {
  lines: readonly string[];
  immediate?: boolean;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const t = window.setTimeout(() => setShown(true), Math.max(0, delay * 1000));
      return () => window.clearTimeout(t);
    }
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [immediate, delay]);

  return (
    <span ref={ref} className={`block ${className}`}>
      {lines.map((line, i) => (
        <span
          key={line + i}
          className="reveal-line block overflow-hidden pb-[0.06em]"
          data-shown={shown ? "true" : "false"}
        >
          <span
            style={{
              transitionDelay: `${delay + i * 0.08}s`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
