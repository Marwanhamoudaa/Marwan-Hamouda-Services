// lib/projects.styles.ts — Projects section CSS, uses same design tokens as hero.styles.ts
export const PROJECTS_STYLES = `
  /* ── Projects Section Shell ── */
  .projects {
    position: relative;
    overflow: hidden;
    background: var(--bg);
    font-family: var(--font-body);
    padding: 7rem 2rem;
  }

  /* Subtle top separator line */
  .projects::before {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    transform: translateX(-50%);
    width: 600px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  /* Ambient glow */
  .projects-glow {
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.05) 0%, transparent 70%);
    top: -200px; right: -200px;
    pointer-events: none;
  }

  .projects-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── Section Header ── */
  .projects-eyebrow {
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
    animation: projFadeUp .5s ease both;
  }
  .projects-eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .projects-heading {
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -.02em;
    color: var(--text);
    margin-bottom: .6rem;
    animation: projFadeUp .5s .08s ease both;
  }
  .projects-heading-accent {
    color: var(--accent);
  }

  .projects-subtitle {
    font-size: .95rem;
    line-height: 1.7;
    color: var(--muted);
    max-width: 540px;
    margin-bottom: 3rem;
    animation: projFadeUp .5s .14s ease both;
  }

  /* ── Filter Tabs ── */
  .projects-filters {
    display: flex;
    gap: .5rem;
    flex-wrap: wrap;
    margin-bottom: 2.5rem;
    animation: projFadeUp .5s .18s ease both;
  }
  .filter-btn {
    font-family: var(--font-mono);
    font-size: .72rem;
    letter-spacing: .06em;
    padding: .35rem .9rem;
    border-radius: 4px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    transition: all .2s;
  }
  .filter-btn:hover {
    color: var(--accent);
    border-color: var(--accent);
    background: rgba(0,255,163,.05);
  }
  .filter-btn.active {
    color: #050913;
    background: var(--accent);
    border-color: var(--accent);
    box-shadow: 0 0 20px rgba(0,255,163,.25);
  }

  /* ── Projects Grid ── */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 1.5rem;
    animation: projFadeUp .5s .22s ease both;
  }
  @media (max-width: 480px) {
    .projects-grid {
      grid-template-columns: 1fr;
    }
  }

  /* ── Project Card ── */
  .project-card {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
    transition: border-color .25s, transform .25s, box-shadow .25s;
  }
  .project-card:hover {
    border-color: rgba(0,255,163,.4);
    transform: translateY(-5px);
    box-shadow: 0 12px 40px rgba(0,255,163,.08);
  }

  /* Card gradient overlay on hover */
  .project-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,255,163,.03) 0%, transparent 60%);
    opacity: 0;
    transition: opacity .25s;
    pointer-events: none;
    z-index: 1;
  }
  .project-card:hover::before { opacity: 1; }

  /* Accent corner line */
  .project-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 50px; height: 2px;
    background: var(--accent);
    border-radius: 0 0 2px 0;
    opacity: 0;
    transition: opacity .25s;
    z-index: 2;
  }
  .project-card:hover::after { opacity: 1; }

  /* ── Card Image ── */
  .project-card-img-wrap {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
    background: rgba(0,255,163,.03);
  }
  .project-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .4s ease;
  }
  .project-card:hover .project-card-img {
    transform: scale(1.05);
  }

  /* Image scan animation on hover */
  .project-card-scan {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(0,255,163,.06) 50%, transparent 60%);
    transform: translateY(-100%);
    pointer-events: none;
  }
  .project-card:hover .project-card-scan {
    animation: cardScan 1.2s ease-in-out;
  }
  @keyframes cardScan {
    0%   { transform: translateY(-100%); }
    100% { transform: translateY(100%); }
  }

  /* Category badge on image */
  .project-card-category {
    position: absolute;
    top: .75rem; right: .75rem;
    font-family: var(--font-mono);
    font-size: .62rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    padding: .2rem .6rem;
    border-radius: 3px;
    background: rgba(5,9,19,.8);
    border: 1px solid var(--border);
    color: var(--accent);
    backdrop-filter: blur(8px);
    z-index: 2;
  }

  /* ── Card Body ── */
  .project-card-body {
    position: relative;
    z-index: 2;
    padding: 1.4rem;
  }

  .project-card-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: .45rem;
    line-height: 1.25;
  }

  .project-card-desc {
    font-size: .82rem;
    line-height: 1.7;
    color: var(--muted);
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Technologies */
  .project-card-techs {
    display: flex;
    gap: .35rem;
    flex-wrap: wrap;
    margin-bottom: 1.2rem;
  }
  .project-tech-pill {
    font-family: var(--font-mono);
    font-size: .62rem;
    letter-spacing: .04em;
    padding: .18rem .5rem;
    border-radius: 3px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: rgba(255,255,255,.02);
    transition: color .15s, border-color .15s;
  }
  .project-card:hover .project-tech-pill {
    border-color: rgba(0,255,163,.25);
  }

  /* Action buttons */
  .project-card-actions {
    display: flex;
    gap: .6rem;
  }
  .project-action-btn {
    display: inline-flex;
    align-items: center;
    gap: .35rem;
    padding: .45rem 1rem;
    border-radius: 5px;
    font-family: var(--font-mono);
    font-size: .72rem;
    font-weight: 500;
    letter-spacing: .04em;
    text-decoration: none;
    transition: all .2s;
    cursor: pointer;
    border: none;
  }

  .project-action-primary {
    background: var(--accent);
    color: #050913;
    box-shadow: 0 0 16px rgba(0,255,163,.2);
    position: relative;
    overflow: hidden;
  }
  .project-action-primary:hover {
    box-shadow: 0 0 28px rgba(0,255,163,.4);
    transform: translateY(-1px);
  }

  .project-action-ghost {
    border: 1px solid var(--border);
    color: var(--text);
    background: transparent;
  }
  .project-action-ghost:hover {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(0,255,163,.05);
  }

  /* ── Empty state ── */
  .projects-empty {
    text-align: center;
    padding: 4rem 2rem;
    border: 1px dashed var(--border);
    border-radius: 12px;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: .85rem;
  }
  .projects-empty-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: .4;
  }

  /* ── Keyframes ── */
  @keyframes projFadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: none; }
  }
`;
