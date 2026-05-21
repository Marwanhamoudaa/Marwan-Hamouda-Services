// lib/process.config.ts — single source of truth for the Process section
export type ProcessIconId = "discovery" | "design" | "development" | "launch";

export interface ProcessStep {
  id:          string;
  number:      string;
  title:       string;
  description: string;
  icon:        ProcessIconId;
}

export interface ProcessConfig {
  sectionLabel:  string;
  heading:       string;
  headingAccent: string;
  subheading:    string;
  steps:         ProcessStep[];
}

export const PROCESS_CONFIG: ProcessConfig = {
  sectionLabel:  "How We Work",
  heading:       "A Process Built for",
  headingAccent: "Clarity & Trust.",
  subheading:
    "No vague timelines or surprises — just a transparent, professional workflow from first call to launch, designed to keep you confident at every step.",
  steps: [
    {
      id:          "discovery",
      number:      "01",
      title:       "Discovery & Strategy",
      description:
        "We begin with a consultation call to fully understand your project, business goals, and the challenges you're facing. Based on that, we define the project requirements and strategy clearly.",
      icon:        "discovery",
    },
    {
      id:          "design",
      number:      "02",
      title:       "Design & Architecture",
      description:
        "At this stage, we create the project structure, UI/UX direction, and system architecture. Initial concepts and wireframes are shared with the client before development starts to ensure alignment.",
      icon:        "design",
    },
    {
      id:          "development",
      number:      "03",
      title:       "Development & Coding",
      description:
        "Here the designs become a real, fast, and scalable product. Focus on clean code, performance, security, and full responsiveness across all devices.",
      icon:        "development",
    },
    {
      id:          "launch",
      number:      "04",
      title:       "Testing & Launch",
      description:
        "Before delivery, we run complete testing to ensure everything works perfectly without issues. Then the project is launched and delivered with full support.",
      icon:        "launch",
    },
  ],
} as const;
