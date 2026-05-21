// components/organisms/AboutLeft.tsx — Server Component
import { AboutBadgesRow } from "@/components/molecules/AboutBadgesRow";
import type { AboutConfig } from "@/lib/about.config";

export function AboutLeft({ config }: { config: AboutConfig }) {
  return (
    <div className="about-left">

      {/* Eyebrow */}
      <div className="about-eyebrow">
        <span className="about-eyebrow-dot" aria-hidden="true" />
        {config.sectionLabel}
      </div>

      {/* Heading — server-rendered for SEO */}
      <h2 className="about-heading">
        {config.heading}{" "}
        <span className="about-heading-accent">{config.headingAccent}</span>
      </h2>

      {/* Bio paragraphs */}
      <div className="about-paragraphs">
        {config.paragraphs.map((p, i) => (
          <p key={i} className="about-p">{p}</p>
        ))}
      </div>

      {/* College tag */}
      <div className="about-college">
        <span className="about-college-icon" aria-hidden="true">🎓</span>
        {config.college}
      </div>

      {/* Skill badges */}
      <AboutBadgesRow badges={config.badges} />

    </div>
  );
}
