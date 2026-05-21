// molecules/TechStack.tsx — SSR-safe molecule
import { TechPill } from "@/components/atoms/TechPill";

export function TechStack({ stack }: { stack: string[] }) {
  return (
    <div className="tech-row">
      {stack.map((tech) => (
        <TechPill key={tech} label={tech} />
      ))}
    </div>
  );
}
