// molecules/AvatarDisplay.tsx — SSR-safe molecule
// Rings & scan are pure-CSS animations; Image is Next.js optimised.
import Image, { type StaticImageData } from "next/image";
import { Badge } from "@/components/atoms/Badge";

interface AvatarDisplayProps {
  photo: string | StaticImageData;
  name: string;
  availableText?: string;
}

export function AvatarDisplay({
  photo,
  name,
  availableText = "Available for work",
}: AvatarDisplayProps) {
  return (
    <div className="avatar-root">
      {/* Orbital rings — pure CSS */}
      <div className="avatar-ring ring-1" aria-hidden="true" />
      <div className="avatar-ring ring-2" aria-hidden="true" />
      <div className="avatar-ring ring-3" aria-hidden="true" />

      <div className="avatar-img-wrap">
        <Image
          src={photo}
          alt={`Photo of ${name}`}
          className="avatar-img"
          priority          // LCP image → preloaded by browser
          sizes="(max-width:480px) 280px, (max-width:1024px) 360px, 420px"
        />
        <div className="avatar-scan" aria-hidden="true" />
      </div>

      {/* Reuse Badge atom for the status pill */}
      <div className="avatar-badge">
        <span className="badge-dot" aria-hidden="true" />
        {availableText}
      </div>
    </div>
  );
}
