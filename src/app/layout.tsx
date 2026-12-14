import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { profile } from "@/data/profile";
import { defaultDescription, identityJsonLd, JsonLd, metadataBase, shareImage, siteName } from "@/lib/seo";

// Apple's own system face (SF Pro) on Apple devices; Inter, its closest open
// cousin, everywhere else. The stack itself lives in globals.css.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Arnold Mubuanga — Développeur, chef de projet & créateur de solutions numériques",
    template: `%s — ${profile.name}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName,
    title: "Arnold Mubuanga — Développeur, chef de projet & créateur de solutions numériques",
    description: defaultDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary",
    title: "Arnold Mubuanga — Développeur, chef de projet & créateur de solutions numériques",
    description: defaultDescription,
    images: [shareImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }}
        />
      </head>
      <body>
        <JsonLd data={identityJsonLd} />
        <a href="#main" className="skip-link">
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
