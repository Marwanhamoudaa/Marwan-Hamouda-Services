// organisms/HeroLeft.tsx — Server Component
// Renders all static text server-side; client islands (RoleTypewriter) are
// leaf nodes so they don't force this component to become a Client Component.
import { Badge }           from "@/components/atoms/Badge";
import { GlitchName }     from "@/components/atoms/GlitchName";
import { StatsRow }        from "@/components/molecules/StatsRow";
import { CTARow }          from "@/components/molecules/CTARow";
import { TechStack }       from "@/components/molecules/TechStack";
import { RoleTypewriter }  from "@/components/organisms/RoleTypewriter";
import type { HeroConfig } from "@/lib/hero.config";

interface HeroLeftProps {
  config: HeroConfig;
}

export function HeroLeft({ config }: HeroLeftProps) {
  return (
    <div className="hero-left">
      <Badge>Portfolio · 2025</Badge>

      {/* h1 is server-rendered — search engines and screen readers see it immediately */}
      <h1 className="hero-name">
        <GlitchName name={config.name} />
      </h1>

      {/*
        Client island: typewriter is the only interactive piece here.
        The static fallback (first role) is the aria-label so SSR/bots read it.
      */}
      <RoleTypewriter roles={config.roles} />

      <p className="hero-desc">{config.description}</p>

      <StatsRow stats={config.stats} />

      <CTARow primary={config.cta.primary} ghost={config.cta.ghost} />

      <TechStack stack={config.techStack} />
    </div>
  );
}
