// lib/contact.styles.ts — Contact section + Footer CSS
export const CONTACT_STYLES = `
  /* ── Contact Section ── */
  .contact {
    position: relative;
    overflow: hidden;
    background: var(--bg);
    font-family: var(--font-body);
    padding: 7rem 2rem 4rem;
  }

  .contact::before {
    content: '';
    position: absolute;
    top: 0; left: 50%;
    transform: translateX(-50%);
    width: 600px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  .contact-glow {
    position: absolute;
    width: 640px; height: 640px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.05) 0%, transparent 70%);
    top: -120px; right: -140px;
    pointer-events: none;
  }

  .contact-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
  }

  .contact-eyebrow {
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
    animation: contactFadeUp .5s ease both;
  }
  .contact-eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 1.4s ease infinite;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    gap: 3rem;
    align-items: start;
  }
  @media (max-width: 900px) {
    .contact-grid {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
  }

  /* ── Left column ── */
  .contact-left-heading {
    font-size: clamp(1.85rem, 3.5vw, 2.75rem);
    font-weight: 800;
    line-height: 1.12;
    letter-spacing: -.02em;
    color: var(--text);
    margin-bottom: 1rem;
    animation: contactFadeUp .5s .06s ease both;
  }
  .contact-left-heading-accent { color: var(--accent); }

  .contact-left-intro {
    font-size: .95rem;
    line-height: 1.8;
    color: var(--muted);
    max-width: 440px;
    margin-bottom: 2rem;
    animation: contactFadeUp .5s .1s ease both;
  }

  .contact-channels {
    display: flex;
    flex-direction: column;
    gap: .85rem;
    width: 100%;
    max-width: 360px;
    animation: contactFadeUp .5s .14s ease both;
  }

  .contact-channel {
    position: relative;
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
    padding: .85rem 1.15rem .85rem .9rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
    text-decoration: none;
    color: var(--text);
    transition: border-color .22s, box-shadow .22s, transform .18s;
  }
  .contact-channel:hover {
    border-color: rgba(0,255,163,.4);
    transform: translateX(4px);
    box-shadow: 0 8px 32px rgba(0,255,163,.1);
  }

  .contact-channel-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 8px;
    background: rgba(0,255,163,.08);
    border: 1px solid rgba(0,255,163,.2);
    color: var(--accent);
    transition: box-shadow .22s, color .22s;
  }
  .contact-channel:hover .contact-channel-icon {
    color: var(--accent2);
    box-shadow: 0 0 22px rgba(0,255,163,.35);
  }
  .contact-channel-icon svg {
    width: 1.2rem;
    height: 1.2rem;
  }

  .contact-channel-text {
    flex: 1;
    min-width: 0;
  }

  .contact-channel-label {
    display: block;
    font-size: .9rem;
    font-weight: 600;
  }
  .contact-channel-hint {
    display: block;
    font-family: var(--font-mono);
    font-size: .68rem;
    color: var(--muted);
    margin-top: .15rem;
    letter-spacing: .03em;
    line-height: 1.4;
    word-break: break-word;
  }

  /* ── Glass form ── */
  .contact-form-panel {
    padding: 2rem 1.85rem 1.85rem;
    border-radius: 14px;
    border: 1px solid rgba(0,255,163,.18);
    background: rgba(10, 16, 32, .55);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow:
      0 4px 32px rgba(0,0,0,.35),
      inset 0 1px 0 rgba(255,255,255,.04);
    animation: contactFadeUp .5s .12s ease both;
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
  }

  .contact-field {
    display: flex;
    flex-direction: column;
    gap: .4rem;
  }

  .contact-label {
    font-family: var(--font-mono);
    font-size: .68rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .contact-input,
  .contact-select,
  .contact-textarea {
    width: 100%;
    padding: .75rem .9rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: rgba(5, 9, 19, .6);
    color: var(--text);
    font-family: var(--font-body);
    font-size: .9rem;
    line-height: 1.5;
    transition: border-color .2s, box-shadow .2s;
    outline: none;
  }
  .contact-input::placeholder,
  .contact-textarea::placeholder {
    color: rgba(107, 122, 153, .65);
  }
  .contact-input:focus,
  .contact-select:focus,
  .contact-textarea:focus {
    border-color: rgba(0,255,163,.45);
    box-shadow: 0 0 0 3px rgba(0,255,163,.08);
  }

  .contact-select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7a99' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right .85rem center;
    padding-right: 2.25rem;
  }
  .contact-select option {
    background: #0a1020;
    color: var(--text);
  }

  .contact-textarea {
    min-height: 120px;
    resize: vertical;
  }

  .contact-submit {
    position: relative;
    overflow: hidden;
    margin-top: .35rem;
    padding: .8rem 1.5rem;
    border: none;
    border-radius: 6px;
    font-family: var(--font-mono);
    font-size: .83rem;
    font-weight: 500;
    letter-spacing: .05em;
    color: #050913;
    background: var(--accent);
    cursor: pointer;
    box-shadow: 0 0 24px rgba(0,255,163,.22);
    transition: transform .15s, box-shadow .2s;
  }
  .contact-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0,255,163,.45);
  }
  .contact-submit:focus-visible {
    outline: 2px solid var(--accent2);
    outline-offset: 3px;
  }
  .contact-submit-shimmer {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
    transform: translateX(-100%);
    animation: shimmer 2.8s infinite;
    pointer-events: none;
  }

  .contact-required { color: var(--accent); }
  .contact-optional {
    font-weight: 400;
    text-transform: none;
    letter-spacing: 0;
    color: var(--muted);
    font-size: .62rem;
  }

  .contact-form-error {
    font-family: var(--font-mono);
    font-size: .75rem;
    color: #ff6b8a;
    margin: 0;
    padding: .5rem .75rem;
    border-radius: 6px;
    border: 1px solid rgba(255,77,106,.25);
    background: rgba(255,77,106,.08);
  }

  .contact-submit:disabled {
    opacity: .7;
    cursor: not-allowed;
    transform: none;
  }

  .contact-form-success-panel {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 380px;
  }

  .contact-form-success {
    text-align: center;
    padding: 1rem;
  }

  .contact-form-success-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    background: rgba(0,255,163,.12);
    border: 1px solid rgba(0,255,163,.35);
    color: var(--accent);
    font-size: 1.25rem;
    margin-bottom: 1rem;
    box-shadow: 0 0 24px rgba(0,255,163,.2);
  }

  .contact-form-success-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: .5rem;
  }

  .contact-form-success-text {
    font-size: .9rem;
    line-height: 1.7;
    color: var(--muted);
    margin-bottom: 1.5rem;
  }

  /* ── Footer ── */
  .site-footer {
    background: var(--bg);
    font-family: var(--font-body);
    padding: 0 2rem 2.5rem;
    border-top: 1px solid var(--border);
  }

  .site-footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding-top: 3rem;
  }

  .site-footer-main {
    display: grid;
    grid-template-columns: 1.2fr 1fr 1fr;
    gap: 2rem;
    align-items: start;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid var(--border);
  }
  @media (max-width: 768px) {
    .site-footer-main {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 2rem;
    }
    .site-footer-nav { justify-content: center; }
    .site-footer-brand { align-items: center; }
  }

  .site-footer-brand {
    display: flex;
    flex-direction: column;
    gap: .65rem;
  }

  .footer-logo {
    display: inline-flex;
    align-items: baseline;
    gap: 0;
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -.03em;
    color: var(--text);
    width: fit-content;
  }
  .footer-logo-mark {
    color: var(--accent);
  }
  .footer-logo-text {
    color: var(--text);
  }

  .site-footer-tagline {
    font-size: .875rem;
    line-height: 1.65;
    color: var(--muted);
    max-width: 280px;
  }

  .site-footer-nav {
    display: flex;
    flex-wrap: wrap;
    gap: .5rem 1.5rem;
    justify-content: center;
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .site-footer-nav a {
    font-family: var(--font-mono);
    font-size: .78rem;
    letter-spacing: .05em;
    color: var(--muted);
    text-decoration: none;
    transition: color .15s;
  }
  .site-footer-nav a:hover { color: var(--accent); }

  .site-footer-spacer { display: block; }

  .site-footer-bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    padding-top: 1.75rem;
  }
  @media (max-width: 600px) {
    .site-footer-bottom {
      flex-direction: column;
      text-align: center;
    }
  }

  .site-footer-socials {
    display: flex;
    gap: .65rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .site-footer-social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.35rem;
    height: 2.35rem;
    border-radius: 8px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: var(--surface);
    transition: color .2s, border-color .2s, box-shadow .2s;
  }
  .site-footer-social-link:hover {
    color: var(--accent);
    border-color: rgba(0,255,163,.35);
    box-shadow: 0 0 18px rgba(0,255,163,.15);
  }
  .site-footer-social-link svg {
    width: 1.05rem;
    height: 1.05rem;
  }

  .site-footer-copy {
    font-family: var(--font-mono);
    font-size: .7rem;
    letter-spacing: .04em;
    color: var(--muted);
    margin: 0;
  }

  @keyframes contactFadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: none; }
  }
`;
