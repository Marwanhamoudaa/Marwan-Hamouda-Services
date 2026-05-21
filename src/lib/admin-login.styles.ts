// lib/admin-login.styles.ts — matches dashboard / portfolio design tokens
export const ADMIN_LOGIN_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #050913;
    --surface:   #0a1020;
    --surface2:  #0f1730;
    --border:    rgba(0, 255, 163, 0.14);
    --accent:    #00ffa3;
    --accent2:   #00c8ff;
    --text:      #dce6f5;
    --muted:     #6b7a99;
    --danger:    #ff4d6a;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    min-height: 100vh;
  }

  .admin-login {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem 1.25rem;
    position: relative;
    overflow: hidden;
  }

  .admin-login-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.07) 0%, transparent 70%);
    top: -180px;
    right: -120px;
    pointer-events: none;
  }

  .admin-login-glow-2 {
    position: absolute;
    width: 480px;
    height: 480px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,200,255,.05) 0%, transparent 70%);
    bottom: -140px;
    left: -100px;
    pointer-events: none;
  }

  .admin-login-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,255,163,.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,163,.03) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 100%);
    pointer-events: none;
  }

  .admin-login-back {
    position: absolute;
    top: 1.5rem;
    left: 1.5rem;
    z-index: 10;
    display: inline-flex;
    align-items: center;
    gap: .4rem;
    font-family: var(--font-mono);
    font-size: .72rem;
    letter-spacing: .04em;
    color: var(--muted);
    text-decoration: none;
    padding: .45rem .85rem;
    border-radius: 6px;
    border: 1px solid transparent;
    transition: color .2s, border-color .2s, background .2s;
  }

  .admin-login-back:hover {
    color: var(--accent);
    border-color: var(--border);
    background: rgba(0,255,163,.04);
  }

  .admin-login-card {
    position: relative;
    z-index: 5;
    width: 100%;
    max-width: 420px;
    padding: 2.5rem 2rem 2rem;
    border-radius: 16px;
    border: 1px solid var(--border);
    background: linear-gradient(165deg, rgba(15,23,48,.95) 0%, rgba(10,16,32,.98) 100%);
    box-shadow:
      0 0 0 1px rgba(0,255,163,.04) inset,
      0 24px 64px rgba(0,0,0,.45);
    animation: adminLoginFadeUp .55s ease both;
  }

  .admin-login-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    opacity: .5;
  }

  @keyframes adminLoginFadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .admin-login-brand {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 2rem;
  }

  .admin-login-logo {
    width: 56px;
    height: 56px;
    border-radius: 14px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.35rem;
    font-weight: 800;
    color: #050913;
    margin-bottom: 1.25rem;
    box-shadow: 0 8px 32px rgba(0,255,163,.2);
  }

  .admin-login-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: .4rem;
    font-family: var(--font-mono);
    font-size: .65rem;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: .6rem;
  }

  .admin-login-eyebrow-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: adminLoginPulse 1.5s ease infinite;
  }

  @keyframes adminLoginPulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(0,255,163,.5); }
    50%      { opacity: .7; box-shadow: 0 0 0 6px rgba(0,255,163,0); }
  }

  .admin-login-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text);
    line-height: 1.25;
    margin-bottom: .5rem;
  }

  .admin-login-title-accent {
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .admin-login-desc {
    font-size: .88rem;
    color: var(--muted);
    line-height: 1.55;
    max-width: 300px;
  }

  .admin-login-status {
    display: flex;
    align-items: center;
    gap: .5rem;
    font-family: var(--font-mono);
    font-size: .7rem;
    color: var(--accent);
    padding: .65rem .9rem;
    margin-bottom: 1.25rem;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: rgba(0,255,163,.05);
  }

  .admin-login-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
    animation: adminLoginPulse 1.5s ease infinite;
  }

  .admin-login-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .admin-login-field {
    display: flex;
    flex-direction: column;
    gap: .4rem;
  }

  .admin-login-label {
    font-family: var(--font-mono);
    font-size: .68rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .admin-login-input {
    width: 100%;
    padding: .75rem .9rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: rgba(5, 9, 19, .6);
    color: var(--text);
    font-family: var(--font-body);
    font-size: .9rem;
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }

  .admin-login-input:focus {
    border-color: rgba(0,255,163,.45);
    box-shadow: 0 0 0 3px rgba(0,255,163,.08);
  }

  .admin-login-error {
    font-family: var(--font-mono);
    font-size: .75rem;
    color: #ff6b8a;
    margin: 0;
    padding: .5rem .75rem;
    border-radius: 6px;
    border: 1px solid rgba(255,77,106,.25);
    background: rgba(255,77,106,.08);
  }

  .admin-login-actions {
    display: flex;
    flex-direction: column;
    gap: .75rem;
  }

  .admin-login-btn {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .5rem;
    width: 100%;
    padding: .85rem 1.25rem;
    border-radius: 8px;
    border: none;
    font-family: var(--font-mono);
    font-size: .78rem;
    font-weight: 500;
    letter-spacing: .06em;
    cursor: pointer;
    overflow: hidden;
    transition: transform .2s, box-shadow .2s;
  }

  .admin-login-btn-primary {
    background: linear-gradient(135deg, var(--accent) 0%, #00d98a 100%);
    color: #050913;
    box-shadow: 0 4px 24px rgba(0,255,163,.25);
  }

  .admin-login-btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 32px rgba(0,255,163,.35);
  }

  .admin-login-btn-secondary {
    background: transparent;
    color: var(--text);
    border: 1px solid var(--border);
  }

  .admin-login-btn-secondary:hover {
    border-color: rgba(0,255,163,.35);
    background: rgba(0,255,163,.05);
    color: var(--accent);
  }

  .admin-login-btn-ghost {
    background: transparent;
    color: var(--muted);
    border: 1px solid transparent;
    font-size: .72rem;
  }

  .admin-login-btn-ghost:hover {
    color: var(--danger);
    border-color: rgba(255,77,106,.25);
    background: rgba(255,77,106,.06);
  }

  .admin-login-btn-shimmer {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      105deg,
      transparent 40%,
      rgba(255,255,255,.25) 50%,
      transparent 60%
    );
    transform: translateX(-100%);
    animation: adminLoginShimmer 3s ease infinite;
  }

  @keyframes adminLoginShimmer {
    0%   { transform: translateX(-100%); }
    60%  { transform: translateX(100%); }
    100% { transform: translateX(100%); }
  }

  .admin-login-divider {
    display: flex;
    align-items: center;
    gap: .75rem;
    margin: 1.25rem 0;
    font-family: var(--font-mono);
    font-size: .62rem;
    color: var(--muted);
    letter-spacing: .08em;
    text-transform: uppercase;
  }

  .admin-login-divider::before,
  .admin-login-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  .admin-login-footer {
    margin-top: 1.75rem;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(0,255,163,.08);
    text-align: center;
    font-family: var(--font-mono);
    font-size: .62rem;
    color: var(--muted);
    letter-spacing: .04em;
  }

  .admin-login-footer strong {
    color: var(--accent);
    font-weight: 500;
  }
`;
