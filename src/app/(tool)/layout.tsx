import Link from "next/link";

import { MonogramAMY } from "@/components/ui/Icons";

/**
 * Utility shell for /rib: clean monogram header, direct return link, no distraction.
 */
export default function ToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100svh] flex-col bg-paper text-ink">
      <header className="shrink-0 border-b border-border bg-white/80">
        <div className="mx-auto flex w-full max-w-[36rem] items-center justify-between px-gutter py-4">
          <Link
            href="/"
            aria-label="Arnold Mubuanga — accueil"
            className="inline-flex items-center gap-2.5 text-ink hover:text-accent"
          >
            <MonogramAMY className="h-6 w-6" />
            <span className="text-sm font-semibold tracking-[-0.02em]">Arnold Mubuanga</span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-xs font-medium text-muted-aa transition-colors hover:text-ink"
          >
            mubuanga.com</Link>
        </div>
      </header>

      <main id="main" className="flex flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}
