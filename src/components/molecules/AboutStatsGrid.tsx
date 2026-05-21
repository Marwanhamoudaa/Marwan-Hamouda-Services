// components/molecules/AboutStatsGrid.tsx — SSR-safe molecule
import { AboutStatCard } from "@/components/atoms/AboutStatCard";
import type { StatCard }  from "@/lib/about.config";

export function AboutStatsGrid({ stats }: { stats: StatCard[] }) {
  return (
    <div className="about-right">
      {stats.map((s) => (
        <AboutStatCard key={s.label} {...s} />
      ))}
    </div>
  );
}
