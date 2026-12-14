"use client";

import { useEffect, useState } from "react";

import { liveClocks } from "@/data/site";

export default function LiveClocks({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 10_000);
    return () => window.clearInterval(id);
  }, []);

  const fmt = (zone: string) => {
    if (!now) return "--:--";
    return new Intl.DateTimeFormat("fr-FR", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
  };

  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${className}`}>
      {liveClocks.map((clock) => (
        <li key={clock.city} className="flex items-center gap-2 text-xs tabular-nums">
          <span className={variant === "dark" ? "text-white/55" : "text-muted-aa"}>
            {clock.city}
          </span>
          <span className={variant === "dark" ? "font-medium text-white" : "font-medium text-ink"}>
            {fmt(clock.zone)}
          </span>
        </li>
      ))}
    </ul>
  );
}
