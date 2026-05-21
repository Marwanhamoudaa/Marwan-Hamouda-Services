// atoms/GlitchName.tsx — SSR-safe: glitch is pure CSS, zero JS
export function GlitchName({ name }: { name: string }) {
  return (
    <span className="glitch-wrap">
      <span className="glitch-main">{name}</span>
      <span aria-hidden="true" className="glitch-clone glitch-a">{name}</span>
      <span aria-hidden="true" className="glitch-clone glitch-b">{name}</span>
    </span>
  );
}
