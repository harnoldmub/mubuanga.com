"use client";

import { useState } from "react";

import { experiences } from "@/data/profile";

export default function InteractiveTimeline() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = experiences[selectedIdx];

  return (
    <div className="grid-12 items-start border-t border-border py-12 lg:py-16">
      {/* Sélecteur de période */}
      <div className="col-span-6 md:col-span-5 lg:col-span-4">
        <p className="eyebrow">Parcours</p>
        <div role="tablist" aria-label="Parcours professionnel" className="mt-3 space-y-1">
          {experiences.map((exp, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={exp.company + exp.period}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(idx)}
                className={`flex w-full items-baseline justify-between gap-4 rounded-md px-4 py-4 text-left transition-colors ${
                  active ? "bg-paper text-ink" : "text-ink hover:bg-paper/60"
                }`}
              >
                <div>
                  <p className="font-semibold">{exp.company}</p>
                  <p className="mt-1 text-sm text-muted">
                    {exp.role}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-sm tabular-nums ${active ? "text-accent-link" : "text-muted"}`}
                >
                  {exp.period}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Détail de l'étape sélectionnée */}
      <div className="col-span-6 mt-8 md:col-span-7 md:mt-0 lg:col-span-7 lg:col-start-6">
        <h3 className="text-title font-semibold text-ink">
          {current.company}
        </h3>
        <p className="mt-2 text-lead text-muted">
          {current.role}, {current.periodLabel.toLowerCase()}
        </p>
        <p className="mt-5 max-w-[58ch] text-ink">
          {current.summary}
        </p>

        <ul className="mt-6 space-y-1.5">
          {current.highlights.map((h) => (
            <li key={h} className="text-ink">
              {h}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted">{current.stack.join(", ")}</p>
      </div>
    </div>
  );
}
