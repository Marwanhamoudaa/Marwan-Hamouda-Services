// app/layout.tsx — Root layout (Server Component)
// Font preload links live here so Next.js injects them into <head> on every page.
import type { Metadata, Viewport } from "next";
import { HERO_CONFIG } from "@/lib/hero.config";
import "./globals.css";

export const viewport: Viewport = {
  width:       "device-width",
  initialScale: 1,
  themeColor:  "#050913",
};

// Root-level metadata (page.tsx overrides title/description per page)
export const metadata: Metadata = {
  metadataBase: new URL(HERO_CONFIG.seo.siteUrl),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to Google Fonts CDN to cut DNS + TLS latency */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon"             href="/favicon.ico" sizes="any" />
        <link rel="icon"             href="/favicon.svg"  type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest"         href="/site.webmanifest" />
      </head>
      <body>{children}</body>
    </html>
  );
}
