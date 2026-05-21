// atoms/StatChip.tsx — SSR-safe atom
export interface StatChipProps {
  value: string;
  label: string;
}

export function StatChip({ value, label }: StatChipProps) {
  return (
    <div className="stat-chip">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
