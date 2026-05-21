// lib/hero.config.ts — single source of truth, imported by both page.tsx (SEO)
// and the component tree. No "use client" — plain TypeScript, tree-shakeable.
import type { StaticImageData } from "next/image";
import image from "@/assets/image.jpg";

export interface HeroConfig {
  /** Full name shown in the h1 and used for SEO */
  name: string;
  /** Path or static import for the profile photo */
  photo: string | StaticImageData;
  /** One-liner for meta description and the hero paragraph */
  description: string;
  /** Cycled by the typewriter; first item used as SEO fallback */
  roles: readonly string[];
  availableText: string;
  stats: { value: string; label: string }[];
  techStack: string[];
  cta: {
    primary: { label: string; href: string };
    ghost:   { label: string; href: string };
  };
  /** SEO-specific fields (only consumed by page.tsx → generateMetadata) */
  seo: {
    siteUrl:       string;   // e.g. "https://marwan.dev"
    twitterHandle: string;   // e.g. "@marwandev"
    ogImagePath:   string;   // relative to public/, e.g. "/og-image.png"
    keywords:      string[];
  };
}

export const HERO_CONFIG: HeroConfig = {
  name: "Marwan Hamouda",
  photo: image,
  description:
    "I build fast, accessible, and beautiful interfaces that users love. " +
    "Focused on crafting pixel-perfect experiences with clean, scalable code — " +
    "from design systems to full production apps.",
  roles: [
    "Frontend Developer",
    "Next.js Specialist",
    "UI/UX Craftsman",
    "Performance Nerd",
    "React Specialist",
  ],
  availableText: "Available for work",
  stats: [
    { value: "4+",  label: "Years Exp." },
    { value: "30+", label: "Projects"   },
    { value: "12+", label: "Clients"    },
  ],
  techStack: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Node.js"],
  cta: {
    primary: { label: "View Projects →", href: "#projects" },
    ghost:   { label: "Hire Me",         href: "#contact"  },
  },
  seo: {
    siteUrl:       "https://marwan.dev",
    twitterHandle: "@marwandev",
    ogImagePath:   "/og-image.png",
    keywords: [
      "Frontend Developer",
      "React Developer",
      "Next.js",
      "TypeScript",
      "UI Engineer",
      "Marwan Hamouda",
    ],
  },
} as const;
