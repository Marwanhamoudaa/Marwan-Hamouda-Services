// components/atoms/AboutStatCard.tsx — SSR-safe atom
import type { StatCard } from "@/lib/about.config";

export function AboutStatCard({ value, label, sublabel }: StatCard) {
  return (
    <div className="about-stat-card">
      <div className="about-stat-value">{value}</div>
      <div className="about-stat-label">{label}</div>
      {sublabel && (
        <div className="about-stat-sublabel">{sublabel}</div>
      )}
    </div>
  );
}
