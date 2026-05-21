// templates/HeroSection.tsx — Server Component (layout shell)
// Composes organisms into the two-column hero layout.
// ParticleCanvas is the only "use client" import here; it's a leaf node.
import { HeroLeft }       from "@/components/organisms/HeroLeft";
import { HeroRight }      from "@/components/organisms/HeroRight";
import { ParticleCanvas } from "@/components/organisms/ParticleCanvas";
import { STYLES }         from "@/lib/hero.styles";
import type { HeroConfig } from "@/lib/hero.config";

export function HeroSection({ config }: { config: HeroConfig }) {
  return (
    <>
      {/* All CSS injected once at the template level */}
      <style>{STYLES}</style>

      <section id="home" className="hero" aria-label={`${config.name} — portfolio hero`}>
        {/* Client island: canvas animation, isolated leaf node */}
        <ParticleCanvas />

        {/* Ambient decorative blobs (CSS-only, SSR) */}
        <div className="glow-top-right"   aria-hidden="true" />
        <div className="glow-bottom-left" aria-hidden="true" />

        <div className="hero-inner">
          <HeroLeft  config={config} />
          <HeroRight config={config} />
        </div>
      </section>
    </>
  );
}
