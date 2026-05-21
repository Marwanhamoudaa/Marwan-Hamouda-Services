// components/molecules/AboutBadgesRow.tsx — SSR-safe molecule
import { AboutBadge } from "@/components/atoms/AboutBadge";

export function AboutBadgesRow({ badges }: { badges: string[] }) {
  return (
    <div className="about-badges">
      {badges.map((b) => (
        <AboutBadge key={b} label={b} />
      ))}
    </div>
  );
}
