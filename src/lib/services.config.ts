// lib/services.config.ts — single source of truth for the Services section
export interface Service {
  id:          string;
  icon:        string;   // emoji icon — no extra deps
  title:       string;
  description: string;
  tags:        string[];
}

export interface ServicesConfig {
  sectionLabel:  string;
  heading:       string;
  headingAccent: string;
  subheading:    string;
  services:      Service[];
  cta: {
    label: string;
    href:  string;
  };
}

export const SERVICES_CONFIG: ServicesConfig = {
  sectionLabel:  "What I Do",
  heading:       "Full-Stack Services",
  headingAccent: "Built to Perform.",
  subheading:
    "End-to-end web development — from marketing sites and landing pages to production apps with APIs, auth, databases and deployment.",
  cta: { label: "Let's Work Together →", href: "#contact" },
  services: [
    {
      id: "custom-websites",
      icon: "🌐",
      title: "Custom Websites",
      description:
        "Professional business and corporate websites with clear structure, brand-aligned design, contact flows and mobile-first layouts that represent your company online.",
      tags: ["Next.js", "Responsive", "SEO", "Tailwind"],
    },
    {
      id: "landing-pages",
      icon: "🖥️",
      title: "Landing Pages",
      description:
        "High-converting, visually polished landing pages optimised for speed and search. Smooth animations, strong CTAs and layouts built to turn visitors into leads.",
      tags: ["Next.js", "Framer Motion", "SEO", "A/B-ready"],
    },
    {
      id: "portfolio-business",
      icon: "🎨",
      title: "Portfolio & Business Sites",
      description:
        "Multi-page sites for creatives and businesses — services, about, team, testimonials, blog and contact — with consistent branding and easy updates.",
      tags: ["Next.js", "MDX", "CMS", "Responsive"],
    },
    {
      id: "fullstack-apps",
      icon: "⚡",
      title: "Full-Stack Web Applications",
      description:
        "End-to-end product builds: React/Next.js frontends wired to Node APIs, databases and auth — from MVP to production-ready features with clean architecture.",
      tags: ["Next.js", "Node.js", "Prisma", "TypeScript"],
    },
    {
      id: "frontend",
      icon: "🧱",
      title: "Frontend Development",
      description:
        "Component-driven UIs with React and Next.js — state management, forms, routing, accessibility, design systems and pixel-accurate implementation from Figma.",
      tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    },
    {
      id: "backend-apis",
      icon: "🔧",
      title: "Backend & REST APIs",
      description:
        "Secure server routes and REST APIs with validation, error handling, pagination and documentation — powering dashboards, mobile web and third-party clients.",
      tags: ["Node.js", "Next.js API", "REST", "Zod"],
    },
    {
      id: "web-apps",
      icon: "📱",
      title: "Interactive Web Apps",
      description:
        "Feature-rich apps with complex flows, role-based access, file uploads, notifications and real-time feedback — structured for maintainability and scale.",
      tags: ["React", "Next.js", "Auth", "React Query"],
    },
    {
      id: "dashboards",
      icon: "📊",
      title: "Dashboards & Admin Panels",
      description:
        "Data-heavy admin UIs with charts, filterable tables, KPI cards, export actions and role permissions — fast, clear and pleasant for daily operators.",
      tags: ["React", "Recharts", "Tables", "Tailwind"],
    },
    {
      id: "ecommerce",
      icon: "🛒",
      title: "E-Commerce Stores",
      description:
        "Online shops with catalogues, cart, checkout, payment gateways, order status and inventory-friendly admin — tuned for trust and conversions.",
      tags: ["Next.js", "Stripe", "CMS", "TypeScript"],
    },
    {
      id: "saas-mvp",
      icon: "🚀",
      title: "SaaS & MVP Development",
      description:
        "Lean SaaS builds: onboarding, subscriptions, user settings, core workflows and admin tools — shipped iteratively so you can validate and grow.",
      tags: ["Next.js", "Stripe", "Auth", "PostgreSQL"],
    },
    {
      id: "auth-security",
      icon: "🔐",
      title: "Authentication & Security",
      description:
        "Login, signup, OAuth, sessions, JWT, protected routes and role-based access — implemented with secure defaults and sensible session handling.",
      tags: ["NextAuth", "JWT", "OAuth", "RBAC"],
    },
    {
      id: "databases",
      icon: "🗄️",
      title: "Database Design & Integration",
      description:
        "Schema design, migrations, relations and optimised queries with Prisma or SQL — reliable data layers for users, orders, content and analytics.",
      tags: ["PostgreSQL", "Prisma", "MySQL", "Migrations"],
    },
    {
      id: "api-integration",
      icon: "🔗",
      title: "API & Third-Party Integration",
      description:
        "Connect your app to payment providers, email, maps, CRMs, webhooks and external REST/GraphQL services — robust error handling and typed clients.",
      tags: ["REST", "GraphQL", "Webhooks", "Axios"],
    },
    {
      id: "realtime",
      icon: "📡",
      title: "Real-Time Features",
      description:
        "Live updates, chat, notifications and collaborative views using polling, SSE or WebSockets — keeping UIs in sync without full page reloads.",
      tags: ["WebSockets", "SSE", "React", "Polling"],
    },
    {
      id: "cms",
      icon: "📝",
      title: "CMS & Content Management",
      description:
        "Headless CMS setup so non-developers can edit pages, blogs and product copy — structured content models mapped cleanly into Next.js.",
      tags: ["Sanity", "Contentful", "Strapi", "MDX"],
    },
    {
      id: "ui-systems",
      icon: "🧩",
      title: "UI & Design Systems",
      description:
        "Reusable component libraries with Tailwind and shadcn/ui — tokens, variants and documentation so every screen stays consistent as the product grows.",
      tags: ["shadcn/ui", "Tailwind", "Figma", "A11y"],
    },
    {
      id: "performance",
      icon: "⚙️",
      title: "Performance Optimisation",
      description:
        "Audits and fixes for Core Web Vitals, bundle size, caching, images, SSR/ISR and lazy loading — measurable gains in speed and user experience.",
      tags: ["Lighthouse", "SSR", "Web Vitals", "Caching"],
    },
    {
      id: "seo-analytics",
      icon: "📈",
      title: "SEO & Analytics Setup",
      description:
        "Metadata, sitemaps, structured data, Open Graph, Search Console and analytics hooks — so your site is discoverable and measurable from day one.",
      tags: ["SEO", "JSON-LD", "GA4", "Search Console"],
    },
    {
      id: "deployment",
      icon: "☁️",
      title: "Deployment & DevOps",
      description:
        "Production deploys on Vercel, environment variables, preview branches, CI checks and domain/SSL setup — stable releases with minimal downtime.",
      tags: ["Vercel", "CI/CD", "Env config", "DNS"],
    },
    {
      id: "maintenance",
      icon: "🛠️",
      title: "Maintenance & Support",
      description:
        "Bug fixes, dependency updates, small feature additions and monitoring — keeping your live app secure, current and running smoothly over time.",
      tags: ["Updates", "Fixes", "Monitoring", "Docs"],
    },
  ],
} as const;
