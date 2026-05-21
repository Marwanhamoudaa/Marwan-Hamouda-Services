// lib/services.styles.ts — Services section CSS, same design tokens
export const SERVICES_STYLES = `
  /* ── Services Section Shell ── */
  .services {
    position: relative;
    overflow: hidden;
    background: var(--bg);
    font-family: var(--font-body);
    padding: 7rem 2rem;
  }

  /* Top separator */
  .services::before {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    transform: translateX(-50%);
    width: 600px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  /* Ambient glow — right side to alternate with about */
  .services-glow {
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.04) 0%, transparent 70%);
    top: -160px; right: -160px;
    pointer-events: none;
  }

  /* ── Header ── */
  .services-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
  }

  .services-header {
    text-align: center;
    margin-bottom: 4rem;
  }

  .services-eyebrow {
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
    animation: svcFadeUp .5s ease both;
  }
  .services-eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .services-heading {
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -.02em;
    color: var(--text);
    margin-bottom: .6rem;
    animation: svcFadeUp .5s .08s ease both;
  }
  .services-heading-accent { color: var(--accent); }

  .services-subheading {
    font-size: .95rem;
    line-height: 1.8;
    color: var(--muted);
    max-width: 580px;
    margin: 0 auto 0;
    animation: svcFadeUp .5s .14s ease both;
  }

  /* ── Slider ── */
  .services-slider {
    margin-bottom: 3.5rem;
    animation: svcFadeUp .5s .2s ease both;
  }

  .services-slider-controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.25rem;
    margin-top: 1.5rem;
  }

  .services-slider-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 6px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    font-family: var(--font-mono);
    font-size: 1rem;
    cursor: pointer;
    transition: border-color .2s, color .2s, box-shadow .2s, transform .15s;
  }
  .services-slider-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
    box-shadow: 0 0 20px rgba(0,255,163,.15);
    transform: translateY(-1px);
  }
  .services-slider-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .services-slider-counter {
    font-family: var(--font-mono);
    font-size: .78rem;
    letter-spacing: .08em;
    color: var(--muted);
    min-width: 4.5rem;
    text-align: center;
  }
  .services-slider-counter-current { color: var(--accent); }
  .services-slider-counter-sep { margin: 0 .25rem; opacity: .5; }

  .services-slider-viewport {
    overflow: hidden;
    width: 100%;
    touch-action: pan-y pinch-zoom;
  }

  .services-slider-track {
    display: flex;
    gap: 1.2rem;
    transition: transform .45s cubic-bezier(.4, 0, .2, 1);
    will-change: transform;
  }

  .services-slide {
    flex: 0 0 var(--slide-width, 320px);
    min-width: 0;
  }

  .services-slider-dots {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: .45rem;
    margin-top: 1rem;
  }

  .services-slider-dot {
    width: 8px;
    height: 8px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: var(--border);
    cursor: pointer;
    transition: background .2s, transform .2s, box-shadow .2s;
  }
  .services-slider-dot:hover {
    background: rgba(0,255,163,.45);
    transform: scale(1.15);
  }
  .services-slider-dot.active {
    background: var(--accent);
    box-shadow: 0 0 12px rgba(0,255,163,.5);
    transform: scale(1.2);
  }
  .services-slider-dot:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  /* ── Service Card ── */
  .services-slider .svc-card {
    height: 100%;
    animation: none;
  }

  .svc-card {
    position: relative;
    overflow: hidden;
    padding: 1.8rem 1.6rem;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
    transition: border-color .22s, transform .22s, box-shadow .22s;
    cursor: default;
    animation: svcFadeUp .5s ease both;
  }

  .svc-card { animation-delay: calc(.06s * var(--i, 0)); }

  .svc-card:hover {
    border-color: rgba(0,255,163,.4);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,255,163,.07);
  }

  /* Gradient shimmer on hover */
  .svc-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,255,163,.05) 0%, transparent 55%);
    opacity: 0;
    transition: opacity .22s;
    pointer-events: none;
  }
  .svc-card:hover::before { opacity: 1; }

  /* Accent top-left corner bar */
  .svc-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 40px; height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    border-radius: 0 0 2px 0;
    opacity: 0;
    transition: opacity .22s, width .22s;
  }
  .svc-card:hover::after { opacity: 1; width: 60px; }

  /* Icon */
  .svc-icon {
    font-size: 2rem;
    line-height: 1;
    margin-bottom: 1rem;
    display: block;
    filter: drop-shadow(0 0 8px rgba(0,255,163,.2));
    transition: transform .22s;
  }
  .svc-card:hover .svc-icon { transform: scale(1.1) rotate(-4deg); }

  /* Title */
  .svc-title {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: .65rem;
    line-height: 1.3;
  }

  /* Description */
  .svc-desc {
    font-size: .855rem;
    line-height: 1.75;
    color: var(--muted);
    margin-bottom: 1.2rem;
  }

  /* Tags */
  .svc-tags {
    display: flex;
    flex-wrap: wrap;
    gap: .35rem;
  }
  .svc-tag {
    font-family: var(--font-mono);
    font-size: .63rem;
    letter-spacing: .04em;
    padding: .18rem .55rem;
    border-radius: 3px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: rgba(255,255,255,.02);
    transition: color .15s, border-color .15s;
  }
  .svc-card:hover .svc-tag {
    color: var(--accent);
    border-color: rgba(0,255,163,.3);
  }

  /* ── CTA row ── */
  .services-cta {
    display: flex;
    justify-content: center;
    animation: svcFadeUp .5s .6s ease both;
  }
  .services-cta-btn {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    padding: .75rem 2rem;
    border-radius: 5px;
    font-family: var(--font-mono);
    font-size: .83rem;
    font-weight: 500;
    letter-spacing: .05em;
    text-decoration: none;
    background: var(--accent);
    color: #050913;
    box-shadow: 0 0 24px rgba(0,255,163,.25);
    transition: transform .15s, box-shadow .15s;
  }
  .services-cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0,255,163,.45);
  }
  .services-cta-shimmer {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
    transform: translateX(-100%);
    animation: shimmer 2.8s infinite;
  }

  /* ── Keyframes ── */
  @keyframes svcFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: none; }
  }
`;
