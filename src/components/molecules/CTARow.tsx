// molecules/CTARow.tsx — SSR-safe molecule
import { CTAButton, type CTAButtonProps } from "@/components/atoms/CTAButton";

interface CTARowProps {
  primary: Omit<CTAButtonProps, "variant">;
  ghost: Omit<CTAButtonProps, "variant">;
}

export function CTARow({ primary, ghost }: CTARowProps) {
  return (
    <div className="cta-row">
      <CTAButton {...primary} variant="primary" />
      <CTAButton {...ghost} variant="ghost" />
    </div>
  );
}
