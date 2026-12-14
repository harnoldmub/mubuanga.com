import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    // Apple's web palette (apple.com): white and #F5F5F7 surfaces, #1D1D1F
    // text, #6E6E73 secondary, #D2D2D7 hairlines, blue #0071E3 for actions.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      paper: {
        DEFAULT: "#F5F5F7",
        surface: "#FFFFFF",
        line: "#D2D2D7",
        soft: "rgba(0, 0, 0, 0.04)",
      },
      ink: {
        DEFAULT: "#1D1D1F",
        raised: "#000000",
        line: "rgba(255, 255, 255, 0.16)",
        soft: "rgba(255, 255, 255, 0.08)",
      },
      white: "#FFFFFF",
      black: "#000000",
      muted: "#6E6E73",
      "muted-aa": "#6E6E73",
      "muted-dark": "#A1A1A6",
      border: "#D2D2D7",
      accent: {
        DEFAULT: "#0071E3",
        hover: "#0077ED",
        link: "#0066CC",
        dark: "#2997FF",
        soft: "rgba(0, 113, 227, 0.08)",
      },
      // Legacy aliases for /carte & /rib compatibility
      grey: "#6E6E73",
      gold: { DEFAULT: "#0071E3", soft: "rgba(0, 113, 227, 0.08)" },
    },
    borderRadius: {
      none: "0",
      xs: "4px",
      sm: "8px",
      DEFAULT: "12px",
      md: "12px",
      lg: "18px",
      xl: "28px",
      full: "9999px",
    },
    fontFamily: {
      display: ["var(--font-apple)"],
      sans: ["var(--font-apple)"],
      serif: ["var(--font-apple)"],
      mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
    },
    extend: {
      fontSize: {
        mega: ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        display: ["clamp(2.5rem, 5.6vw, 4.5rem)", { lineHeight: "1.07", letterSpacing: "-0.015em" }],
        title: ["clamp(2rem, 3.8vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        heading: ["clamp(1.3rem, 1.9vw, 1.75rem)", { lineHeight: "1.18", letterSpacing: "-0.005em" }],
        lead: ["clamp(1.1rem, 1.4vw, 1.3125rem)", { lineHeight: "1.5", letterSpacing: "0" }],
        meta: ["0.8125rem", { lineHeight: "1.35", letterSpacing: "0" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 4.2vw, 4.5rem)",
        section: "clamp(5rem, 10vw, 9.5rem)",
      },
      maxWidth: {
        shell: "1680px",
        measure: "62ch",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
