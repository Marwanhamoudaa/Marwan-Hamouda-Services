// organisms/HeroRight.tsx — Server Component
import { AvatarDisplay }   from "@/components/molecules/AvatarDisplay";
import type { HeroConfig } from "@/lib/hero.config";

export function HeroRight({ config }: { config: HeroConfig }) {
  return (
    <div className="hero-right">
      <AvatarDisplay
        photo={config.photo}
        name={config.name}
        availableText={config.availableText}
      />
    </div>
  );
}
