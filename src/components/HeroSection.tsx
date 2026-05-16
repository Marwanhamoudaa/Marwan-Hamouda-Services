"use client";
import Image from "next/image";
import image from "../assets/image.jpg"

import { useEffect, useRef, useState } from "react";

// =============================================================================
// CONFIG — edit all your personal info here, nothing else needs to change
// ====================================================== =======================
const CONFIG = {
  name: "Marwan Hamouda",
  photo: image,
  description:
    "I build fast, accessible, and beautiful interfaces that users love. Focused on crafting pixel-perfect experiences with clean, scalable code — from design systems to full production apps.",
  roles: ["Frontend Developer", "React Specialist", "UI/UX Craftsman", "Performance Nerd"],
  stats: [
    { value: "4+",  label: "Years Exp." },
    { value: "30+", label: "Projects"   },
    { value: "12+", label: "Clients"    },
  ],
  techStack: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Node.js"],
  cta: {
    primary: { label: "View Projects →", href: "#projects" },
    ghost:   { label: "Hire Me",         href: "#contact"  },
  },
} as const;

// =============================================================================
// STYLES — all CSS lives here, grouped by concern
// =============================================================================
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* ── Design tokens ── */
  :root {
    --bg:        #050913;
    --surface:   #0a1020;
    --border:    rgba(0, 255, 163, 0.14);
    --accent:    #00ffa3;
    --accent2:   #00c8ff;
    --text:      #dce6f5;
    --muted:     #6b7a99;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
  }

  body { background: var(--bg); color: var(--text); }

  /* ── Section shell ── */
  .hero {
    position: relative;
    overflow: hidden;
    min-height: 100vh;
    display: flex;
    align-items: center;
    font-family: var(--font-body);
    background: var(--bg);
  }

  /* Subtle dot-grid overlay */
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,255,163,.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,163,.025) 1px, transparent 1px);
    background-size: 44px 44px;
    pointer-events: none;
  }

  /* Ambient glow blobs */
  .glow-top-right {
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.07) 0%, transparent 70%);
    top: -160px; right: -160px;
    pointer-events: none;
  }
  .glow-bottom-left {
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,200,255,.05) 0%, transparent 70%);
    bottom: -100px; left: -100px;
    pointer-events: none;
  }

  /* ── Two-column layout ── */
  .hero-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 6rem 2rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  @media (max-width: 860px) {
    .hero-inner { grid-template-columns: 1fr; text-align: center; }
    .hero-right  { order: -1; display: flex; justify-content: center; }
    .stats-row, .cta-row, .tech-row { justify-content: center; }
    .hero-desc   { margin-inline: auto; }
  }

  /* ─────────────────────── LEFT COLUMN ─────────────────────── */

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    font-family: var(--font-mono);
    font-size: .72rem;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: var(--accent);
    border: 1px solid var(--border);
    padding: .28rem .75rem;
    border-radius: 3px;
    margin-bottom: 1.4rem;
    animation: fadeUp .5s ease both;
  }
  .eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .hero-name {
    font-size: clamp(2.6rem, 5.5vw, 4.6rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -.025em;
    color: var(--text);
    margin-bottom: .55rem;
    animation: fadeUp .5s .08s ease both;
  }

  /* Glitch effect on name */
  .glitch-wrap  { position: relative; display: inline-block; }
  .glitch-main  { position: relative; z-index: 1; }
  .glitch-clone { position: absolute; top: 0; left: 0; width: 100%; pointer-events: none; }
  .glitch-a {
    color: var(--accent2);
    clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
    animation: glitchTop 4.5s infinite;
  }
  .glitch-b {
    color: var(--accent);
    clip-path: polygon(0 60%, 100% 60%, 100% 100%, 0 100%);
    animation: glitchBottom 4.5s infinite;
  }
  @keyframes glitchTop {
    0%,91%,100% { transform: translate(0);          opacity: 0;  }
    92%          { transform: translate(-3px,  1px); opacity: .7; }
    94%          { transform: translate( 3px, -1px); opacity: .7; }
    96%          { transform: translate(0);          opacity: 0;  }
  }
  @keyframes glitchBottom {
    0%,91%,100% { transform: translate(0);          opacity: 0;  }
    93%          { transform: translate( 3px,  2px); opacity: .7; }
    95%          { transform: translate(-3px,  0);   opacity: .7; }
    97%          { transform: translate(0);           opacity: 0;  }
  }

  .role-line {
    font-family: var(--font-mono);
    font-size: clamp(1rem, 1.8vw, 1.2rem);
    font-weight: 500;
    color: var(--accent);
    min-height: 1.8em;
    margin-bottom: 1.4rem;
    animation: fadeUp .5s .16s ease both;
  }
  .cursor {
    display: inline-block;
    width: 2px; height: .9em;
    background: var(--accent);
    margin-left: 2px;
    vertical-align: middle;
    animation: blink .8s step-end infinite;
  }
  @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0 } }

  .hero-desc {
    font-size: .95rem;
    line-height: 1.8;
    color: var(--muted);
    max-width: 460px;
    margin-bottom: 2rem;
    animation: fadeUp .5s .24s ease both;
  }

  /* Stats */
  .stats-row {
    display: flex;
    gap: .85rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
    animation: fadeUp .5s .30s ease both;
  }
  .stat-chip {
    display: flex;
    flex-direction: column;
    gap: .15rem;
    min-width: 85px;
    padding: .55rem 1rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: rgba(0,255,163,.04);
  }
  .stat-value { font-size: 1.4rem; font-weight: 800; color: var(--accent); line-height: 1; }
  .stat-label { font-family: var(--font-mono); font-size: .67rem; letter-spacing: .06em; color: var(--muted); }

  /* CTA buttons */
  .cta-row {
    display: flex;
    gap: .85rem;
    flex-wrap: wrap;
    margin-bottom: 2.2rem;
    animation: fadeUp .5s .36s ease both;
  }
  .cta-btn {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    padding: .7rem 1.6rem;
    border-radius: 5px;
    font-family: var(--font-mono);
    font-size: .83rem;
    font-weight: 500;
    letter-spacing: .05em;
    text-decoration: none;
    transition: transform .15s, box-shadow .15s;
    cursor: pointer;
  }
  .cta-btn:hover { transform: translateY(-2px); }

  .cta-primary { background: var(--accent); color: #050913; box-shadow: 0 0 24px rgba(0,255,163,.3); }
  .cta-primary:hover { box-shadow: 0 0 40px rgba(0,255,163,.5); }

  .cta-shimmer {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
    transform: translateX(-100%);
    animation: shimmer 2.8s infinite;
  }
  @keyframes shimmer { to { transform: translateX(100%); } }

  .cta-ghost { border: 1px solid var(--border); color: var(--text); background: transparent; }
  .cta-ghost:hover { border-color: var(--accent); color: var(--accent); background: rgba(0,255,163,.05); }

  /* Tech pills */
  .tech-row {
    display: flex;
    gap: .45rem;
    flex-wrap: wrap;
    animation: fadeUp .5s .42s ease both;
  }
  .tech-pill {
    font-family: var(--font-mono);
    font-size: .69rem;
    letter-spacing: .04em;
    padding: .22rem .6rem;
    border-radius: 3px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: rgba(255,255,255,.02);
    transition: color .15s, border-color .15s;
    cursor: default;
  }
  .tech-pill:hover { color: var(--accent); border-color: var(--accent); }

  /* ─────────────────────── RIGHT COLUMN — Avatar ─────────────────────── */

  .hero-right { display: flex; justify-content: flex-end; align-items: center; }

  .avatar-root {
    position: relative;
    width: 420px; height: 420px;
    animation: fadeIn .9s .2s ease both;
  }
  @media (max-width: 1024px) { .avatar-root { width: 360px; height: 360px; } }
  @media (max-width: 480px)  { .avatar-root { width: 280px; height: 280px; } }

  /* Orbital rings */
  .avatar-ring {
    position: absolute;
    border-radius: 50%;
    border: 1px solid var(--border);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
  }
  .ring-1 { width: 100%;  height: 100%;  animation: spin 16s linear infinite;         border-top-color:    rgba(0,255,163,.4);  }
  .ring-2 { width: 116%;  height: 116%;  animation: spin 24s linear infinite reverse; border-right-color:  rgba(0,200,255,.3);  }
  .ring-3 { width: 132%;  height: 132%;  animation: spin 36s linear infinite;         border-bottom-color: rgba(0,255,163,.15); }
  @keyframes spin { to { transform: translate(-50%,-50%) rotate(360deg); } }

  /* Photo circle */
  .avatar-img-wrap {
    position: absolute;
    inset: 11%;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid rgba(0,255,163,.3);
    background: var(--surface);
  }
  .avatar-img { width: 100%; height: 100%; object-fit: cover; }

  /* Scan-line overlay */
  .avatar-scan {
    position: absolute; inset: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(0,255,163,.07) 50%, transparent 60%);
    animation: scan 3.2s ease-in-out infinite;
  }
  @keyframes scan { 0%,100% { transform:translateY(-60%); } 50% { transform:translateY(60%); } }

  /* Status badge */
  .avatar-badge {
    position: absolute;
    bottom: 3%; left: 50%;
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    gap: .4rem;
    padding: .32rem .85rem;
    border-radius: 20px;
    border: 1px solid var(--border);
    background: rgba(5,9,19,.85);
    backdrop-filter: blur(10px);
    font-family: var(--font-mono);
    font-size: .68rem;
    color: var(--accent);
    white-space: nowrap;
  }
  .badge-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.5s ease infinite;
  }

  /* ── Shared keyframes ── */
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
  @keyframes fadeIn { from { opacity:0; }                              to { opacity:1; }                 }
  @keyframes pulse  {
    0%,100% { box-shadow: 0 0 0 0   rgba(0,255,163,.5); }
    50%      { box-shadow: 0 0 0 5px transparent;        }
  }
`;

// =============================================================================
// HOOKS
// =============================================================================

/** Cycles through words with a typewriter + delete effect. */
function useTypewriter(words: string[], charSpeed = 80, pauseMs = 1800) {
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
        setWordIdx(i => (i + 1) % words.length);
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

// =============================================================================
// SUB-COMPONENTS
// =============================================================================

/** Animated particle-network canvas rendered behind the content. */
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx    = canvas.getContext("2d")!;
    let   animId: number;

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    const PARTICLE_COUNT  = 80;
    const CONNECTION_DIST = 120;

    const dots = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Move & paint dots
      for (const d of dots) {
        d.x += d.vx; if (d.x < 0 || d.x > canvas.width)  d.vx *= -1;
        d.y += d.vy; if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,255,163,0.5)";
        ctx.fill();
      }

      // Connect nearby dots
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx   = dots[i].x - dots[j].x;
          const dy   = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONNECTION_DIST) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(0,255,163,${0.1 * (1 - dist / CONNECTION_DIST)})`;
            ctx.lineWidth   = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(drawFrame);
    };
    drawFrame();

    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

/** Name with a subtle periodic glitch animation. */
function GlitchName({ name }: { name: string }) {
  return (
    <span className="glitch-wrap">
      <span className="glitch-main">{name}</span>
      <span aria-hidden className="glitch-clone glitch-a">{name}</span>
      <span aria-hidden className="glitch-clone glitch-b">{name}</span>
    </span>
  );
}

/** Profile photo with rotating rings, a scan line, and a status badge. */
function AvatarDisplay() {
  return (
    <div className="avatar-root">
      <div className="avatar-ring ring-1" />
      <div className="avatar-ring ring-2" />
      <div className="avatar-ring ring-3" />

      <div className="avatar-img-wrap">
        {/* ✏️  Swap src for your real photo, e.g. "/images/me.jpg" */}
        <Image src={image} alt="Profile photo" className="avatar-img" />
        <div className="avatar-scan" />
      </div>

      <div className="avatar-badge">
        <span className="badge-dot" />
        Available for work
      </div>
    </div>
  );
}

/** A stat number + label card. */
function StatChip({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat-chip">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/** Solid accent or outlined ghost link button. */
function CTAButton({ href, label, variant }: { href: string; label: string; variant: "primary" | "ghost" }) {
  return (
    <a href={href} className={`cta-btn cta-${variant}`}>
      {variant === "primary" && <span className="cta-shimmer" />}
      {label}
    </a>
  );
}

// =============================================================================
// HERO SECTION — main export
// =============================================================================
export default function HeroSection() {
  const currentRole = useTypewriter(CONFIG.roles);

  return (
    <>
      <style>{STYLES}</style>

      <section className="hero">
        <ParticleBackground />
        <div className="glow-top-right"   />
        <div className="glow-bottom-left" />

        <div className="hero-inner">

          {/* ── Left: text content ── */}
          <div className="hero-left">

            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Portfolio · 2025
            </div>

            <h1 className="hero-name">
              <GlitchName name={CONFIG.name} />
            </h1>

            <p className="role-line">
              {currentRole}<span className="cursor" />
            </p>

            <p className="hero-desc">{CONFIG.description}</p>

            <div className="stats-row">
              {CONFIG.stats.map(s => <StatChip key={s.label} {...s} />)}
            </div>

            <div className="cta-row">
              <CTAButton {...CONFIG.cta.primary} variant="primary" />
              <CTAButton {...CONFIG.cta.ghost}   variant="ghost"   />
            </div>

            <div className="tech-row">
              {CONFIG.techStack.map(tech => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>

          </div>

          {/* ── Right: avatar ── */}
          <div className="hero-right">
            <AvatarDisplay />
          </div>

        </div>
      </section>
    </>
  );
}
