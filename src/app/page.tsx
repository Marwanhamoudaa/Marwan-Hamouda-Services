// app/page.tsx — Server Component (no "use client" ever goes here)
// ─────────────────────────────────────────────────────────────────────────────
// ★ SEO lives entirely here:
//   • generateMetadata()  → <title>, <meta>, Open Graph, Twitter Card
//   • JSON-LD script      → structured data for Google rich results
//   • Semantic HTML       → <main>, aria-labels (rendered by server, indexed immediately)
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata }  from "next";
import { HeroSection }    from "@/components/templates/HeroSection";
import { HERO_CONFIG }    from "@/lib/hero.config";
import { AboutSection }    from "@/components/templates/AboutSection";
import { ABOUT_CONFIG }    from "@/lib/about.config";
import { ProjectsSection } from "@/components/templates/ProjectsSection";
import { ServicesSection } from "@/components/templates/ServicesSection";
import { SERVICES_CONFIG } from "@/lib/services.config";
import { ProcessSection } from "@/components/templates/ProcessSection";
import { PROCESS_CONFIG } from "@/lib/process.config";
import { ContactFooterSection } from "@/components/templates/ContactFooterSection";
import { CONTACT_CONFIG } from "@/lib/contact.config";

// Always fetch fresh projects from the database (no static cache of the list).
export const dynamic = "force-dynamic";

const { name, description, roles, seo } = HERO_CONFIG;
const { siteUrl, twitterHandle, ogImagePath, keywords } = seo;

// ── 1. Next.js metadata API (replaces <Head>) ────────────────────────────────
export const metadata: Metadata = {
  // Title template: "Marwan Hamouda | Frontend Developer"
  title: {
    default:  `${name} | ${roles[0]}`,
    template: `%s | ${name}`,
  },
  description,
  keywords,
  authors: [{ name, url: siteUrl }],
  creator: name,

  // Canonical URL
  alternates: { canonical: siteUrl },

  // Open Graph (Facebook, LinkedIn, iMessage, Slack previews)
  openGraph: {
    type:        "website",
    url:         siteUrl,
    title:       `${name} — ${roles[0]}`,
    description,
    siteName:    name,
    images: [
      {
        url:    `${siteUrl}${ogImagePath}`,
        width:  1200,
        height: 630,
        alt:    `${name} — ${roles[0]}`,
      },
    ],
  },

  // Twitter / X card
  twitter: {
    card:        "summary_large_image",
    site:        twitterHandle,
    creator:     twitterHandle,
    title:       `${name} — ${roles[0]}`,
    description,
    images:      [`${siteUrl}${ogImagePath}`],
  },

  // Robots (index + follow by default; override per-page if needed)
  robots: {
    index:          true,
    follow:         true,
    googleBot: {
      index:             true,
      follow:            true,
      "max-image-preview": "large",
    },
  },

  // Verification tokens — replace with real values
  verification: {
    google: "REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN",
  },
};

// ── 2. JSON-LD structured data ───────────────────────────────────────────────
// Google uses this for rich results (knowledge panels, breadcrumbs, etc.)
const jsonLd = {
  "@context": "https://schema.org",
  "@type":    "Person",
  name,
  url:         siteUrl,
  description,
  image:       `${siteUrl}${ogImagePath}`,
  sameAs: [
    // Add your real social URLs here
    "https://github.com/Marwanhamoudaa",
    `https://linkedin.com/in/${name.toLowerCase().replace(" ", "")}`,
  ],
  jobTitle:    roles[0],
  knowsAbout:  HERO_CONFIG.techStack,
  offers: {
    "@type":       "Offer",
    availability:  "https://schema.org/InStock",
    description:   "Available for freelance frontend development projects.",
  },
};

// ── 3. Page component ────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      {/*
        JSON-LD injected as an inline script in <head>.
        next/script with strategy="beforeInteractive" runs before hydration,
        so Googlebot sees it on first load.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/*
        <main> wraps the page for landmark navigation (screen readers, SEO).
        The hero h1 is rendered server-side inside HeroSection → HeroLeft.
      */}
      <main id="main-content" aria-label={`${name}'s portfolio`}>
        <HeroSection config={HERO_CONFIG} />
        <AboutSection config={ABOUT_CONFIG} />
        <ServicesSection config={SERVICES_CONFIG} />
        <ProcessSection config={PROCESS_CONFIG} />
        <ProjectsSection />
        <ContactFooterSection config={CONTACT_CONFIG} />
      </main>
    </>
  );
}
