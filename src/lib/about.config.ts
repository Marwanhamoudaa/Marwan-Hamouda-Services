// lib/about.config.ts — single source of truth for the About section
export interface StatCard {
  value: string;
  label: string;
  sublabel?: string;
}

export interface AboutConfig {
  sectionLabel: string;
  heading:      string;
  headingAccent: string;
  paragraphs:   string[];
  age:          number;
  college:      string;
  stats:        StatCard[];
  badges:       string[];
}

export const ABOUT_CONFIG: AboutConfig = {
  sectionLabel:  "About Me",
  heading:       "Turning ideas into",
  headingAccent: "real products.",
  paragraphs: [
    "Frontend Developer specialized in building modern, responsive and user-focused web applications using React and Next.js.",
    "I focus on creating fast, clean and scalable interfaces that help businesses present their services professionally and improve user experience across all devices.",
    "Experienced with dashboards, landing pages, portfolio websites and API integration — with strong attention to performance, responsiveness and smooth UI interactions.",
  ],
  age:     21,
  college: "Computer and Control Engineering",
  stats: [
    { value: "21",  label: "Years Old",        sublabel: "Based in Egypt"         },
    { value: "4+",  label: "Years Experience", sublabel: "Frontend Development"   },
    { value: "30+", label: "Projects Built",   sublabel: "Delivered & deployed"   },
    { value: "12+", label: "Happy Clients",    sublabel: "Across multiple domains" },
  ],
  badges: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Node.js",
    "REST APIs",
    "Figma",
  ],
} as const;
