// components/atoms/AboutBadge.tsx — SSR-safe atom
export function AboutBadge({ label }: { label: string }) {
  return <span className="about-badge">{label}</span>;
}
