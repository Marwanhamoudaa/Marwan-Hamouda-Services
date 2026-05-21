// lib/about.styles.ts — About section CSS, uses same design tokens as hero.styles.ts
export const ABOUT_STYLES = `
  /* ── About Section Shell ── */
  .about {
    position: relative;
    overflow: hidden;
    background: var(--bg);
    font-family: var(--font-body);
    padding: 7rem 2rem;
  }

  /* Subtle top separator line */
  .about::before {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    transform: translateX(-50%);
    width: 600px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  /* Ambient glow — mirrors hero but flipped side */
  .about-glow {
    position: absolute;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,200,255,.05) 0%, transparent 70%);
    top: -120px; left: -120px;
    pointer-events: none;
  }

  /* ── Two-column grid ── */
  .about-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 4rem;
    align-items: start;
  }

  @media (max-width: 860px) {
    .about-inner {
      grid-template-columns: 1fr;
      gap: 3rem;
    }
    .about-right { order: -1; }
  }

  /* ── LEFT: Text column ── */

  .about-eyebrow {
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
    animation: aboutFadeUp .5s ease both;
  }
  .about-eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .about-heading {
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -.02em;
    color: var(--text);
    margin-bottom: 1.8rem;
    animation: aboutFadeUp .5s .08s ease both;
  }
  .about-heading-accent {
    color: var(--accent);
  }

  .about-paragraphs {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
    animation: aboutFadeUp .5s .16s ease both;
  }
  .about-p {
    font-size: .95rem;
    line-height: 1.85;
    color: var(--muted);
  }

  /* College tag */
  .about-college {
    display: inline-flex;
    align-items: center;
    gap: .5rem;
    font-family: var(--font-mono);
    font-size: .75rem;
    color: var(--accent2);
    border: 1px solid rgba(0,200,255,.2);
    background: rgba(0,200,255,.05);
    padding: .35rem .9rem;
    border-radius: 4px;
    margin-bottom: 2rem;
    animation: aboutFadeUp .5s .22s ease both;
  }
  .about-college-icon {
    font-style: normal;
    font-size: .85rem;
  }

  /* Skill badges */
  .about-badges {
    display: flex;
    flex-wrap: wrap;
    gap: .45rem;
    animation: aboutFadeUp .5s .28s ease both;
  }
  .about-badge {
    font-family: var(--font-mono);
    font-size: .69rem;
    letter-spacing: .04em;
    padding: .22rem .65rem;
    border-radius: 3px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: rgba(255,255,255,.02);
    transition: color .15s, border-color .15s, background .15s;
    cursor: default;
  }
  .about-badge:hover {
    color: var(--accent);
    border-color: var(--accent);
    background: rgba(0,255,163,.05);
  }

  /* ── RIGHT: Stats grid ── */
  .about-right {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    animation: aboutFadeUp .5s .2s ease both;
  }

  .about-stat-card {
    position: relative;
    overflow: hidden;
    padding: 1.6rem 1.4rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
    transition: border-color .2s, transform .2s;
    cursor: default;
  }
  .about-stat-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,255,163,.04) 0%, transparent 60%);
    opacity: 0;
    transition: opacity .2s;
  }
  .about-stat-card:hover {
    border-color: rgba(0,255,163,.35);
    transform: translateY(-3px);
  }
  .about-stat-card:hover::before { opacity: 1; }

  /* Accent corner line */
  .about-stat-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 36px; height: 2px;
    background: var(--accent);
    border-radius: 0 0 2px 0;
    opacity: .6;
  }

  .about-stat-value {
    font-size: 2.4rem;
    font-weight: 800;
    color: var(--accent);
    line-height: 1;
    margin-bottom: .3rem;
    font-family: var(--font-body);
  }
  .about-stat-label {
    font-size: .8rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: .2rem;
  }
  .about-stat-sublabel {
    font-family: var(--font-mono);
    font-size: .65rem;
    letter-spacing: .04em;
    color: var(--muted);
  }

  /* ── Keyframes ── */
  @keyframes aboutFadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: none; }
  }
`;
