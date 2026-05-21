// atoms/CTAButton.tsx — SSR-safe atom (plain <a>, no client state)
export interface CTAButtonProps {
  href: string;
  label: string;
  variant: "primary" | "ghost";
  /** Forwarded to <a> for accessibility */
  ariaLabel?: string;
}

export function CTAButton({ href, label, variant, ariaLabel }: CTAButtonProps) {
  return (
    <a
      href={href}
      className={`cta-btn cta-${variant}`}
      aria-label={ariaLabel ?? label}
    >
      {variant === "primary" && (
        <span className="cta-shimmer" aria-hidden="true" />
      )}
      {label}
    </a>
  );
}
