/**
 * Mesure respectueuse de la confidentialité.
 * Ne transmet jamais les coordonnées, emails, téléphones ou descriptions de projets.
 */

export type AnalyticsEventName =
  | "project_view"
  | "cta_start_project"
  | "form_start"
  | "form_step"
  | "form_abandon"
  | "form_submit"
  | "whatsapp_click"
  | "email_click";

export function trackEvent(
  name: AnalyticsEventName,
  payload?: Record<string, string | number | boolean | undefined>,
) {
  if (typeof window === "undefined") return;

  // Strip any accidental PII keys defensively
  const safePayload: Record<string, string | number | boolean> = {};
  if (payload) {
    for (const [k, v] of Object.entries(payload)) {
      if (v === undefined) continue;
      if (/email|phone|tel|name|firstName|description|message/i.test(k)) continue;
      safePayload[k] = v;
    }
  }

  window.dispatchEvent(new CustomEvent("amy:track", { detail: { name, payload: safePayload } }));

  // Forward to Plausible / Umami / gtag if loaded on host
  const win = window as unknown as {
    plausible?: (e: string, o?: { props?: Record<string, unknown> }) => void;
    umami?: { track?: (e: string, p?: Record<string, unknown>) => void };
    gtag?: (cmd: string, e: string, p?: Record<string, unknown>) => void;
  };

  try {
    win.plausible?.(name, { props: safePayload });
    win.umami?.track?.(name, safePayload);
    win.gtag?.("event", name, safePayload);
  } catch {
    // Non-blocking
  }
}
