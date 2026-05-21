// components/templates/ServicesSection.tsx — Server Component
import { ServicesHeader } from "@/components/molecules/ServicesHeader";
import { ServicesSlider } from "@/components/organisms/ServicesSlider";
import { SERVICES_STYLES } from "@/lib/services.styles";
import type { ServicesConfig } from "@/lib/services.config";

export function ServicesSection({ config }: { config: ServicesConfig }) {
  return (
    <>
      <style>{SERVICES_STYLES}</style>

      <section
        id="services"
        className="services"
        aria-label="Services offered"
      >
        <div className="services-glow" aria-hidden="true" />

        <div className="services-inner">
          <ServicesHeader
            sectionLabel={config.sectionLabel}
            heading={config.heading}
            headingAccent={config.headingAccent}
            subheading={config.subheading}
          />

          <ServicesSlider services={config.services} />

          <div className="services-cta">
            <a href={config.cta.href} className="services-cta-btn">
              <span className="services-cta-shimmer" aria-hidden="true" />
              {config.cta.label}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
