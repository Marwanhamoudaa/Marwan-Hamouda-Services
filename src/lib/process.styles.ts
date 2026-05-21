// lib/process.styles.ts — Process section CSS, same design tokens as other sections
export const PROCESS_STYLES = `
  /* ── Process Section Shell ── */
  .process {
    position: relative;
    overflow: hidden;
    background: var(--bg);
    font-family: var(--font-body);
    padding: 7rem 2rem;
  }

  .process::before {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    transform: translateX(-50%);
    width: 600px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  .process-glow {
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,200,255,.04) 0%, transparent 70%);
    bottom: -180px; left: -180px;
    pointer-events: none;
  }

  .process-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── Header (matches services / projects) ── */
  .process-header {
    text-align: center;
    margin-bottom: 3.5rem;
  }

  .process-eyebrow {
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
    animation: procFadeUp .5s ease both;
  }
  .process-eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .process-heading {
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -.02em;
    color: var(--text);
    margin-bottom: .6rem;
    animation: procFadeUp .5s .08s ease both;
  }
  .process-heading-accent { color: var(--accent); }

  .process-subheading {
    font-size: .95rem;
    line-height: 1.8;
    color: var(--muted);
    max-width: 580px;
    margin: 0 auto;
    animation: procFadeUp .5s .14s ease both;
  }

  /* ── Timeline (centered) ── */
  .process-timeline {
    width: 100%;
    max-width: 1080px;
    margin: 0 auto;
  }

  .process-rail {
    position: relative;
    display: none;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.2rem;
    margin-bottom: 2rem;
    padding: 0 .15rem;
  }
  @media (min-width: 1025px) {
    .process-rail { display: grid; }
  }

  .process-rail-line {
    position: absolute;
    left: 12.5%; right: 12.5%;
    top: 1.25rem;
    height: 1px;
    transform-origin: left center;
    background: linear-gradient(90deg, transparent, rgba(0,255,163,.45), transparent);
  }

  .process-rail-node {
    display: flex;
    justify-content: center;
  }

  .process-rail-badge {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    border: 1px solid rgba(0,255,163,.35);
    background: var(--bg);
    font-family: var(--font-mono);
    font-size: .68rem;
    font-weight: 500;
    letter-spacing: .06em;
    color: var(--accent);
    box-shadow: 0 0 20px rgba(0,255,163,.15);
  }

  .process-cards {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.2rem;
    justify-content: center;
    padding: 0;
    margin: 0;
  }

  @media (max-width: 1024px) {
    .process-cards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-width: 640px;
      margin-inline: auto;
    }
  }

  @media (max-width: 600px) {
    .process-cards {
      grid-template-columns: minmax(0, 1fr);
      max-width: 400px;
    }
  }

  .process-cards-item {
    display: flex;
    justify-content: center;
    min-width: 0;
  }

  /* ── Step Card (eye-comfort sizing & padding) ── */
  .process-card {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 260px;
    min-height: 100%;
    padding: 1.35rem 1.25rem 1.3rem;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
    cursor: default;
    transition: border-color .22s, box-shadow .22s;
  }

  .process-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,255,163,.05) 0%, transparent 55%);
    opacity: 0;
    transition: opacity .22s;
    pointer-events: none;
  }
  .process-card:hover::before { opacity: 1; }

  .process-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 40px; height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    border-radius: 0 0 2px 0;
    opacity: 0;
    transition: opacity .22s, width .22s;
  }
  .process-card:hover::after { opacity: 1; width: 56px; }

  .process-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: .75rem;
    margin-bottom: .95rem;
    padding: 0;
  }

  .process-card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 2.65rem;
    height: 2.65rem;
    border-radius: 10px;
    border: 1px solid rgba(0,255,163,.2);
    background: rgba(0,255,163,.06);
    transition: transform .22s;
  }
  .process-card:hover .process-card-icon { transform: scale(1.05); }

  .process-card-icon svg {
    width: 1.35rem;
    height: 1.35rem;
    color: var(--accent);
    transition: color .22s;
  }
  .process-card:hover .process-card-icon svg { color: var(--accent2); }

  .process-card-num {
    font-family: var(--font-mono);
    font-size: .65rem;
    letter-spacing: .12em;
    color: var(--muted);
    padding-top: .35rem;
    transition: color .2s;
  }
  .process-card:hover .process-card-num { color: var(--accent); }

  .process-card-title {
    font-size: .95rem;
    font-weight: 700;
    line-height: 1.35;
    color: var(--text);
    margin: 0 0 .55rem;
    padding: 0;
  }

  .process-card-desc {
    flex: 1;
    font-size: .855rem;
    line-height: 1.72;
    color: var(--muted);
    margin: 0;
    padding: 0;
  }

  .process-card-foot {
    height: 1px;
    margin-top: 1rem;
    padding: 0;
    background: linear-gradient(90deg, rgba(0,255,163,.35), transparent);
    opacity: 0;
    transition: opacity .22s;
  }
  .process-card:hover .process-card-foot { opacity: 1; }

  @keyframes procFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: none; }
  }
`;
