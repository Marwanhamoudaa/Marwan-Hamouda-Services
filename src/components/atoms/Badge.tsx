// atoms/Badge.tsx  — pure presentational, no client deps → SSR-safe
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <div className={`eyebrow ${className}`}>
      <span className="eyebrow-dot" aria-hidden="true" />
      {children}
    </div>
  );
}
