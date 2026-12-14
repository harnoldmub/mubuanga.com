"use client";

import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics";

export default function CaseStudyTracker({
  slug,
  category,
}: {
  slug: string;
  category: string;
}) {
  useEffect(() => {
    trackEvent("project_view", { slug, category });
  }, [slug, category]);

  return null;
}
