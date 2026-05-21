"use client";
// atoms/Cursor.tsx — tiny client atom; isolated so it doesn't bubble "use client" up
// The blinking cursor is CSS-only but lives next to the typewriter text (client)
export function Cursor() {
  return <span className="cursor" aria-hidden="true" />;
}
