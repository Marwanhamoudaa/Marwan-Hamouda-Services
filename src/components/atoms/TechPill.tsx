// atoms/TechPill.tsx — SSR-safe atom
export function TechPill({ label }: { label: string }) {
  return <span className="tech-pill">{label}</span>;
}
