// lib/contact.config.ts — single source of truth for Contact & Footer
export interface SocialChannel {
  id:       string;
  label:    string;
  href:     string;
  hint?:    string;
  external?: boolean;
}

export interface NavLink {
  label: string;
  href:  string;
}

export interface ContactConfig {
  sectionLabel:  string;
  heading:       string;
  headingAccent: string;
  intro:         string;
  channels:      SocialChannel[];
  form: {
    submitLabel: string;
  };
  footer: {
    logoMark:    string;
    logoText:    string;
    tagline:     string;
    navLinks:    NavLink[];
    socialLinks: SocialChannel[];
    copyright:   string;
  };
  email: string;
}

const LINKEDIN_URL = "https://www.linkedin.com/in/marwan-hamouda-6a645325b/";
const EMAIL = "marwanhamouda231@gmail.com";

export const CONTACT_CONFIG: ContactConfig = {
  sectionLabel:  "Get In Touch",
  heading:       "Let's build something",
  headingAccent: "great together.",
  intro:
    "Have a project in mind or need a developer who cares about craft? Reach out directly — I typically reply within 24 hours and love collaborating on ambitious web products.",
  email: EMAIL,
  channels: [
    {
      id:       "whatsapp",
      label:    "WhatsApp",
      hint:     "01511110262",
      href:     "https://wa.me/201511110262",
      external: true,
    },
    {
      id:    "email",
      label: "Email",
      hint:  EMAIL,
      href:  `mailto:${EMAIL}`,
    },
    {
      id:       "linkedin",
      label:    "LinkedIn",
      hint:     "Connect professionally",
      href:     LINKEDIN_URL,
      external: true,
    },
  ],
  form: {
    submitLabel: "Send Message",
  },
  footer: {
    logoMark:  "M",
    logoText:  "arwan.",
    tagline:   "Building fast, polished web experiences that help brands grow.",
    navLinks: [
      { label: "Home",      href: "#home"      },
      { label: "Services",  href: "#services"  },
      { label: "Portfolio", href: "#projects"  },
      { label: "About",     href: "#about"     },
    ],
    socialLinks: [
      {
        id:       "github",
        label:    "GitHub",
        href:     "https://github.com/Marwanhamoudaa",
        external: true,
      },
      {
        id:       "linkedin",
        label:    "LinkedIn",
        href:     LINKEDIN_URL,
        external: true,
      },
    ],
    copyright: "© 2026 Marwan Hamouda. All rights reserved.",
  },
} as const;
