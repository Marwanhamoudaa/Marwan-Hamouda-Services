// molecules/StatsRow.tsx — SSR-safe molecule
import { StatChip, type StatChipProps } from "@/components/atoms/StatChip";

interface StatsRowProps {
  stats: StatChipProps[];
}

export function StatsRow({ stats }: StatsRowProps) {
  return (
    <div className="stats-row">
      {stats.map((s) => (
        <StatChip key={s.label} {...s} />
      ))}
    </div>
  );
}
