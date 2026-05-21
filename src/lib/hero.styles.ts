// lib/hero.styles.ts — all component CSS in one place, imported by the template.
// Keeping styles co-located with the config means zero style drift.
export const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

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

  .hero {
    position: relative; overflow: hidden; min-height: 100vh;
    display: flex; align-items: center;
    font-family: var(--font-body); background: var(--bg);
  }
  .hero::before {
    content: ''; position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(0,255,163,.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,163,.025) 1px, transparent 1px);
    background-size: 44px 44px; pointer-events: none;
  }

  .glow-top-right {
    position: absolute; width: 700px; height: 700px; border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.07) 0%, transparent 70%);
    top: -160px; right: -160px; pointer-events: none;
  }
  .glow-bottom-left {
    position: absolute; width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(0,200,255,.05) 0%, transparent 70%);
    bottom: -100px; left: -100px; pointer-events: none;
  }

  .hero-inner {
    position: relative; z-index: 1; width: 100%; max-width: 1200px;
    margin: 0 auto; padding: 6rem 2rem;
    display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem; align-items: center;
  }
  @media (max-width: 860px) {
    .hero-inner { grid-template-columns: 1fr; text-align: center; }
    .hero-right  { order: -1; display: flex; justify-content: center; }
    .stats-row, .cta-row, .tech-row { justify-content: center; }
    .hero-desc   { margin-inline: auto; }
  }

  /* ── Atoms ── */
  .eyebrow {
    display: inline-flex; align-items: center; gap: .45rem;
    font-family: var(--font-mono); font-size: .72rem; letter-spacing: .12em;
    text-transform: uppercase; color: var(--accent);
    border: 1px solid var(--border); padding: .28rem .75rem; border-radius: 3px;
    margin-bottom: 1.4rem; animation: fadeUp .5s ease both;
  }
  .eyebrow-dot {
    width: 6px; height: 6px; border-radius: 50%; background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .hero-name {
    font-size: clamp(2.6rem, 5.5vw, 4.6rem); font-weight: 800;
    line-height: 1.05; letter-spacing: -.025em; color: var(--text);
    margin-bottom: .55rem; animation: fadeUp .5s .08s ease both;
  }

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
    0%,91%,100% { transform:translate(0);          opacity:0;  }
    92%          { transform:translate(-3px, 1px);  opacity:.7; }
    94%          { transform:translate( 3px,-1px);  opacity:.7; }
    96%          { transform:translate(0);           opacity:0;  }
  }
  @keyframes glitchBottom {
    0%,91%,100% { transform:translate(0);          opacity:0;  }
    93%          { transform:translate( 3px, 2px);  opacity:.7; }
    95%          { transform:translate(-3px, 0);    opacity:.7; }
    97%          { transform:translate(0);           opacity:0;  }
  }

  .role-line {
    font-family: var(--font-mono); font-size: clamp(1rem,1.8vw,1.2rem);
    font-weight: 500; color: var(--accent); min-height: 1.8em;
    margin-bottom: 1.4rem; animation: fadeUp .5s .16s ease both;
  }
  .cursor {
    display: inline-block; width: 2px; height: .9em;
    background: var(--accent); margin-left: 2px; vertical-align: middle;
    animation: blink .8s step-end infinite;
  }
  @keyframes blink { 0%,100% { opacity:1 } 50% { opacity:0 } }

  .hero-desc {
    font-size: .95rem; line-height: 1.8; color: var(--muted);
    max-width: 460px; margin-bottom: 2rem; animation: fadeUp .5s .24s ease both;
  }

  /* ── Molecules ── */
  .stats-row { display:flex; gap:.85rem; flex-wrap:wrap; margin-bottom:2rem; animation:fadeUp .5s .30s ease both; }
  .stat-chip {
    display:flex; flex-direction:column; gap:.15rem; min-width:85px;
    padding:.55rem 1rem; border:1px solid var(--border); border-radius:6px;
    background:rgba(0,255,163,.04);
  }
  .stat-value { font-size:1.4rem; font-weight:800; color:var(--accent); line-height:1; }
  .stat-label { font-family:var(--font-mono); font-size:.67rem; letter-spacing:.06em; color:var(--muted); }

  .cta-row { display:flex; gap:.85rem; flex-wrap:wrap; margin-bottom:2.2rem; animation:fadeUp .5s .36s ease both; }
  .cta-btn {
    position:relative; overflow:hidden; display:inline-flex; align-items:center; gap:.45rem;
    padding:.7rem 1.6rem; border-radius:5px; font-family:var(--font-mono);
    font-size:.83rem; font-weight:500; letter-spacing:.05em;
    text-decoration:none; transition:transform .15s, box-shadow .15s; cursor:pointer;
  }
  .cta-btn:hover { transform:translateY(-2px); }
  .cta-primary { background:var(--accent); color:#050913; box-shadow:0 0 24px rgba(0,255,163,.3); }
  .cta-primary:hover { box-shadow:0 0 40px rgba(0,255,163,.5); }
  .cta-shimmer {
    position:absolute; inset:0;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);
    transform:translateX(-100%); animation:shimmer 2.8s infinite;
  }
  @keyframes shimmer { to { transform:translateX(100%); } }
  .cta-ghost { border:1px solid var(--border); color:var(--text); background:transparent; }
  .cta-ghost:hover { border-color:var(--accent); color:var(--accent); background:rgba(0,255,163,.05); }

  .tech-row { display:flex; gap:.45rem; flex-wrap:wrap; animation:fadeUp .5s .42s ease both; }
  .tech-pill {
    font-family:var(--font-mono); font-size:.69rem; letter-spacing:.04em;
    padding:.22rem .6rem; border-radius:3px; border:1px solid var(--border);
    color:var(--muted); background:rgba(255,255,255,.02);
    transition:color .15s, border-color .15s; cursor:default;
  }
  .tech-pill:hover { color:var(--accent); border-color:var(--accent); }

  /* ── Avatar molecule ── */
  .hero-right { display:flex; justify-content:flex-end; align-items:center; }
  .avatar-root { position:relative; width:470px; height:470px; animation:fadeIn .9s .2s ease both; }
  @media (max-width:1024px) { .avatar-root { width:400px; height:400px; } }
  @media (max-width:480px)  { .avatar-root { width:300px; height:300px; } }

  .avatar-ring { position:absolute; border-radius:50%; border:1px solid var(--border); top:50%; left:50%; transform:translate(-50%,-50%); }
  .ring-1 { width:100%;  height:100%;  animation:spin 16s linear infinite;         border-top-color:   rgba(0,255,163,.4); }
  .ring-2 { width:116%;  height:116%;  animation:spin 24s linear infinite reverse; border-right-color: rgba(0,200,255,.3); }
  .ring-3 { width:132%;  height:132%;  animation:spin 36s linear infinite;         border-bottom-color:rgba(0,255,163,.15);}
  @keyframes spin { to { transform:translate(-50%,-50%) rotate(360deg); } }

  .avatar-img-wrap { position:absolute; inset:11%; border-radius:50%; overflow:hidden; border:2px solid rgba(0,255,163,.3); background:var(--surface); }
  .avatar-img { width:100%; height:100%; object-fit:cover; }
  .avatar-scan {
    position:absolute; inset:0;
    background:linear-gradient(180deg,transparent 40%,rgba(0,255,163,.07) 50%,transparent 60%);
    animation:scan 3.2s ease-in-out infinite;
  }
  @keyframes scan { 0%,100% { transform:translateY(-60%); } 50% { transform:translateY(60%); } }

  .avatar-badge {
    position:absolute; bottom:3%; left:50%; transform:translateX(-50%);
    display:inline-flex; align-items:center; gap:.4rem; padding:.32rem .85rem;
    border-radius:20px; border:1px solid var(--border); background:rgba(5,9,19,.85);
    backdrop-filter:blur(10px); font-family:var(--font-mono); font-size:.68rem;
    color:var(--accent); white-space:nowrap;
  }
  .badge-dot { width:7px; height:7px; border-radius:50%; background:var(--accent); animation:pulse 1.5s ease infinite; }

  /* ── Shared keyframes ── */
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
  @keyframes fadeIn { from { opacity:0; }                              to { opacity:1; }                 }
  @keyframes pulse  { 0%,100% { box-shadow:0 0 0 0   rgba(0,255,163,.5); } 50% { box-shadow:0 0 0 5px transparent; } }
`;