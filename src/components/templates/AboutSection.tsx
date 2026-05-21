// components/templates/AboutSection.tsx — Server Component
import { AboutLeft }       from "@/components/organisms/AboutLeft";
import { AboutStatsGrid }  from "@/components/molecules/AboutStatsGrid";
import { ABOUT_STYLES }    from "@/lib/about.styles";
import type { AboutConfig } from "@/lib/about.config";

export function AboutSection({ config }: { config: AboutConfig }) {
  return (
    <>
      <style>{ABOUT_STYLES}</style>

      <section
        id="about"
        className="about"
        aria-label="About Marwan Hamouda"
      >
        <div className="about-glow" aria-hidden="true" />

        <div className="about-inner">
          {/* Left: bio text + badges */}
          <AboutLeft config={config} />

          {/* Right: stats cards grid */}
          <AboutStatsGrid stats={config.stats} />
        </div>
      </section>
    </>
  );
}
