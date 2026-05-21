// components/molecules/ServicesHeader.tsx — SSR-safe molecule
import type { ServicesConfig } from "@/lib/services.config";

type Props = Pick<ServicesConfig, "sectionLabel" | "heading" | "headingAccent" | "subheading">;

export function ServicesHeader({ sectionLabel, heading, headingAccent, subheading }: Props) {
  return (
    <div className="services-header">
      <div className="services-eyebrow">
        <span className="services-eyebrow-dot" aria-hidden="true" />
        {sectionLabel}
      </div>
      <h2 className="services-heading">
        {heading}{" "}
        <span className="services-heading-accent">{headingAccent}</span>
      </h2>
      <p className="services-subheading">{subheading}</p>
    </div>
  );
}
