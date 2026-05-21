// components/atoms/ServiceCard.tsx — SSR-safe atom
import type { CSSProperties } from "react";
import type { Service } from "@/lib/services.config";

export function ServiceCard({
  icon,
  title,
  description,
  tags,
  index,
}: Service & { index: number }) {
  return (
    <article
      className="svc-card"
      style={{ "--i": index } as CSSProperties}
    >
      <span className="svc-icon" role="img" aria-label={title}>
        {icon}
      </span>
      <h3 className="svc-title">{title}</h3>
      <p className="svc-desc">{description}</p>
      <div className="svc-tags">
        {tags.map((tag) => (
          <span key={tag} className="svc-tag">{tag}</span>
        ))}
      </div>
    </article>
  );
}
