"use client";
// organisms/RoleTypewriter.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Isolated "use client" boundary — only this subtree re-renders on the client.
// Everything above it in the tree stays a Server Component.
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useState } from "react";
import { Cursor } from "@/components/atoms/Cursor";

interface RoleTypewriterProps {
  roles: readonly string[];
  charSpeed?: number;
  pauseMs?: number;
}

function useTypewriter(words: readonly string[], charSpeed: number, pauseMs: number) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx,   setWordIdx]   = useState(0);
  const [charIdx,   setCharIdx]   = useState(0);
  const [deleting,  setDeleting]  = useState(false);

  useEffect(() => {
    const word  = words[wordIdx];
    const delay = deleting
      ? charSpeed / 2
      : charIdx === word.length ? pauseMs : charSpeed;

    const timer = setTimeout(() => {
      if (!deleting && charIdx === word.length) {
        setDeleting(true);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % words.length);
      } else {
        const next = charIdx + (deleting ? -1 : 1);
        setCharIdx(next);
        setDisplayed(word.slice(0, next));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, wordIdx, words, charSpeed, pauseMs]);

  return displayed;
}

export function RoleTypewriter({
  roles,
  charSpeed = 80,
  pauseMs   = 1800,
}: RoleTypewriterProps) {
  const displayed = useTypewriter(roles, charSpeed, pauseMs);

  return (
    <p className="role-line" aria-label={`Role: ${roles[0]}`}>
      {displayed}
      <Cursor />
    </p>
  );
}
