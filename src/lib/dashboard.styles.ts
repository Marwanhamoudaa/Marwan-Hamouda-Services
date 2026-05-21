// lib/dashboard.styles.ts — Admin dashboard CSS, same design tokens as hero.styles.ts
export const DASHBOARD_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  .dashboard,
  .dashboard *,
  .dashboard *::before,
  .dashboard *::after {
    box-sizing: border-box;
  }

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

  html:has(.dashboard) {
    height: 100%;
    overflow: hidden;
  }

  body:has(.dashboard) {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    margin: 0;
    height: 100%;
    overflow: hidden;
    overscroll-behavior: none;
  }

  /* ── Dashboard Layout (fixed viewport, no page scroll) ── */
  .dashboard {
    height: 100dvh;
    max-height: 100dvh;
    background: var(--bg);
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .dashboard-body {
    display: flex;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  .dashboard-main {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  /* ── Sidebar ── */
  .dash-sidebar {
    flex-shrink: 0;
    width: 220px;
    border-right: 1px solid var(--border);
    background: rgba(10, 16, 32, .75);
    padding: 1.5rem 0;
    display: flex;
    flex-direction: column;
    gap: .35rem;
  }

  .dash-sidebar-label {
    font-family: var(--font-mono);
    font-size: .62rem;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: var(--muted);
    padding: 0 1.25rem;
    margin-bottom: .5rem;
  }

  .dash-nav-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .5rem;
    width: 100%;
    padding: .7rem 1.25rem;
    border: none;
    border-right: 2px solid transparent;
    background: transparent;
    color: var(--muted);
    font-family: var(--font-mono);
    font-size: .76rem;
    letter-spacing: .04em;
    text-align: left;
    cursor: pointer;
    transition: color .15s, background .15s, border-color .15s;
  }
  .dash-nav-btn:hover {
    color: var(--text);
    background: rgba(0,255,163,.04);
  }
  .dash-nav-btn.active {
    color: var(--accent);
    background: rgba(0,255,163,.07);
    border-right-color: var(--accent);
  }

  .dash-nav-badge {
    font-size: .65rem;
    padding: .12rem .45rem;
    border-radius: 10px;
    background: rgba(0,255,163,.12);
    border: 1px solid rgba(0,255,163,.25);
    color: var(--accent);
  }

  @media (max-width: 768px) {
    .dashboard-body { flex-direction: column; }
    .dash-sidebar {
      width: 100%;
      flex-direction: row;
      border-right: none;
      border-bottom: 1px solid var(--border);
      padding: .5rem;
      gap: .35rem;
    }
    .dash-sidebar-label { display: none; }
    .dash-nav-btn {
      flex: 1;
      justify-content: center;
      border-right: none;
      border-bottom: 2px solid transparent;
      border-radius: 6px;
      padding: .6rem .5rem;
    }
    .dash-nav-btn.active {
      border-right-color: transparent;
      border-bottom-color: var(--accent);
    }
  }

  /* ── Inquiries ── */
  .dash-inquiries-table-wrap {
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
  }

  .dash-inquiries-table {
    width: 100%;
    border-collapse: collapse;
    font-size: .82rem;
  }
  .dash-inquiries-table th {
    font-family: var(--font-mono);
    font-size: .65rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
    text-align: left;
    padding: .85rem 1rem;
    border-bottom: 1px solid var(--border);
    background: rgba(0,255,163,.03);
    white-space: nowrap;
  }
  .dash-inquiries-table td {
    padding: .9rem 1rem;
    border-bottom: 1px solid rgba(0,255,163,.06);
    color: var(--text);
    vertical-align: top;
  }
  .dash-inquiries-table tr:last-child td { border-bottom: none; }
  .dash-inquiries-table tr:hover td { background: rgba(0,255,163,.03); }

  .dash-inquiry-meta {
    font-family: var(--font-mono);
    font-size: .68rem;
    color: var(--muted);
    line-height: 1.5;
  }

  .dash-inquiry-phone {
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: .78rem;
  }

  .dash-inquiry-message {
    max-width: 220px;
    color: var(--muted);
    line-height: 1.5;
    word-break: break-word;
  }

  .dash-inquiry-empty {
    color: var(--muted);
    font-size: .8rem;
  }

  .dash-inquiry-delete {
    font-family: var(--font-mono);
    font-size: .68rem;
    padding: .3rem .65rem;
    border-radius: 4px;
    border: 1px solid rgba(255,77,106,.3);
    background: rgba(255,77,106,.08);
    color: var(--danger);
    cursor: pointer;
    transition: all .15s;
  }
  .dash-inquiry-delete:hover {
    background: rgba(255,77,106,.15);
    border-color: var(--danger);
  }

  .dash-inquiry-cards {
    display: none;
    flex-direction: column;
    gap: 1rem;
  }

  .dash-inquiry-card {
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
    padding: 1.25rem;
  }

  .dash-inquiry-card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: .75rem;
  }

  .dash-inquiry-card-name {
    font-weight: 700;
    font-size: .95rem;
    color: var(--text);
  }

  .dash-inquiry-card-date {
    font-family: var(--font-mono);
    font-size: .65rem;
    color: var(--muted);
    white-space: nowrap;
  }

  .dash-inquiry-card-row {
    font-size: .8rem;
    color: var(--muted);
    margin-bottom: .35rem;
    line-height: 1.5;
  }
  .dash-inquiry-card-row strong {
    color: var(--text);
    font-weight: 600;
  }

  @media (max-width: 1100px) {
    .dash-inquiries-table-wrap { display: none; }
    .dash-inquiry-cards { display: flex; }
  }

  .dashboard-main .dashboard-glow {
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,255,163,.05) 0%, transparent 70%);
    top: -200px; right: -200px;
    pointer-events: none;
    z-index: 0;
  }

  .dashboard-main .dashboard-glow-2 {
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,200,255,.04) 0%, transparent 70%);
    bottom: -150px; left: -150px;
    pointer-events: none;
    z-index: 0;
  }

  /* ── Top Bar ── */
  .dash-topbar {
    flex-shrink: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 2.5rem;
    border-bottom: 1px solid var(--border);
    background: rgba(5,9,19,.92);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }

  .dash-logo {
    display: flex;
    align-items: center;
    gap: .6rem;
    font-family: var(--font-mono);
    font-size: .85rem;
    color: var(--accent);
    letter-spacing: .06em;
  }

  .dash-logo-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: .9rem;
    color: #050913;
    font-weight: 800;
  }

  .dash-topbar-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .dash-user-badge {
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    font-family: var(--font-mono);
    font-size: .72rem;
    color: var(--accent);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: .3rem .8rem;
    background: rgba(0,255,163,.04);
  }

  .dash-user-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--accent);
    animation: dashPulse 1.5s ease infinite;
  }

  .dash-logout-btn {
    display: inline-flex;
    align-items: center;
    gap: .35rem;
    font-family: var(--font-mono);
    font-size: .72rem;
    letter-spacing: .04em;
    padding: .4rem 1rem;
    border-radius: 5px;
    border: 1px solid rgba(255,77,106,.3);
    background: rgba(255,77,106,.08);
    color: var(--danger);
    cursor: pointer;
    transition: all .2s;
  }
  .dash-logout-btn:hover {
    background: rgba(255,77,106,.15);
    border-color: var(--danger);
    box-shadow: 0 0 20px rgba(255,77,106,.15);
  }

  /* ── Main Content ── */
  .dash-content {
    position: relative;
    z-index: 1;
    flex: 1;
    min-height: 0;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 2.5rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .dash-panel {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: rgba(0,255,163,.25) transparent;
  }

  .dash-panel::-webkit-scrollbar {
    width: 6px;
  }
  .dash-panel::-webkit-scrollbar-thumb {
    background: rgba(0,255,163,.25);
    border-radius: 3px;
  }

  .dash-section-title {
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 800;
    color: var(--text);
    margin-bottom: .4rem;
    animation: dashFadeUp .5s ease both;
  }
  .dash-section-title-accent {
    color: var(--accent);
  }

  .dash-section-subtitle {
    font-size: .85rem;
    color: var(--muted);
    font-family: var(--font-mono);
    margin-bottom: 2.5rem;
    animation: dashFadeUp .5s .08s ease both;
  }

  /* ── Add Project Form ── */
  #project-form {
    scroll-margin-top: 5.5rem;
  }

  .dash-form-card {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    padding: 2rem;
    margin-bottom: 3rem;
    animation: dashFadeUp .5s .12s ease both;
  }

  .dash-form-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(0,255,163,.03) 0%, transparent 50%);
    pointer-events: none;
  }

  .dash-form-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 60px; height: 2px;
    background: var(--accent);
    border-radius: 0 0 2px 0;
  }

  .dash-form-header {
    display: flex;
    align-items: center;
    gap: .6rem;
    margin-bottom: 2rem;
    position: relative;
    z-index: 1;
  }

  .dash-form-header-icon {
    width: 36px; height: 36px;
    border-radius: 8px;
    background: rgba(0,255,163,.1);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
  }

  .dash-form-header-text h2 {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text);
  }

  .dash-form-header-text p {
    font-family: var(--font-mono);
    font-size: .68rem;
    color: var(--muted);
    letter-spacing: .04em;
  }

  .dash-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.2rem;
    position: relative;
    z-index: 1;
  }

  @media (max-width: 700px) {
    .dash-form-grid {
      grid-template-columns: 1fr;
    }
  }

  .dash-form-group {
    display: flex;
    flex-direction: column;
    gap: .45rem;
  }

  .dash-form-group.full-width {
    grid-column: 1 / -1;
  }

  .dash-form-label {
    font-family: var(--font-mono);
    font-size: .7rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .dash-form-input,
  .dash-form-textarea,
  .dash-form-select {
    font-family: var(--font-body);
    font-size: .88rem;
    padding: .7rem 1rem;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--bg);
    color: var(--text);
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }

  .dash-form-input:focus,
  .dash-form-textarea:focus,
  .dash-form-select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(0,255,163,.1);
  }

  .dash-form-input::placeholder,
  .dash-form-textarea::placeholder {
    color: var(--muted);
    opacity: .6;
  }

  .dash-form-textarea {
    min-height: 100px;
    resize: vertical;
  }

  .dash-form-select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7a99' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 1rem center;
    padding-right: 2.5rem;
  }

  .dash-form-hint {
    font-family: var(--font-mono);
    font-size: .62rem;
    color: var(--muted);
    opacity: .7;
  }

  /* Submit row */
  .dash-form-submit-row {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: .75rem 1rem;
    margin-top: .6rem;
  }

  .dash-form-submit {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    gap: .45rem;
    padding: .7rem 1.8rem;
    border-radius: 6px;
    border: none;
    font-family: var(--font-mono);
    font-size: .82rem;
    font-weight: 600;
    letter-spacing: .04em;
    background: var(--accent);
    color: #050913;
    cursor: pointer;
    box-shadow: 0 0 24px rgba(0,255,163,.25);
    transition: transform .15s, box-shadow .15s;
  }
  .dash-form-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(0,255,163,.4);
  }
  .dash-form-submit:disabled {
    opacity: .5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  .dash-form-submit-shimmer {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
    transform: translateX(-100%);
    animation: dashShimmer 2.8s infinite;
  }
  @keyframes dashShimmer { to { transform: translateX(100%); } }

  .dash-form-status {
    font-family: var(--font-mono);
    font-size: .75rem;
    padding: .35rem .8rem;
    border-radius: 4px;
    animation: dashFadeUp .3s ease both;
  }
  .dash-form-status.success {
    color: var(--accent);
    background: rgba(0,255,163,.08);
    border: 1px solid rgba(0,255,163,.2);
  }
  .dash-form-status.error {
    color: var(--danger);
    background: rgba(255,77,106,.08);
    border: 1px solid rgba(255,77,106,.2);
  }

  /* ── Projects List ── */
  .dash-projects-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .75rem;
    margin-bottom: 1.5rem;
  }

  .dash-projects-header h2 {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: .5rem;
  }

  .dash-projects-count {
    font-family: var(--font-mono);
    font-size: .65rem;
    padding: .2rem .55rem;
    border-radius: 10px;
    background: rgba(0,255,163,.1);
    color: var(--accent);
    border: 1px solid var(--border);
  }

  .dash-projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 1.2rem;
    animation: dashFadeUp .5s .2s ease both;
  }

  @media (max-width: 768px) {
    .dash-topbar {
      padding: 1rem 1.25rem;
    }
    .dash-content {
      padding: 1.5rem 1.25rem;
    }
    .dash-topbar-actions .dash-user-badge {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .dash-projects-grid {
      grid-template-columns: 1fr;
    }
  }

  /* ── Dashboard Project Card ── */
  .dash-project-card {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface);
    transition: border-color .25s, transform .25s, box-shadow .25s;
  }
  .dash-project-card:hover {
    border-color: rgba(0,255,163,.35);
    transform: translateY(-3px);
    box-shadow: 0 8px 32px rgba(0,255,163,.06);
  }

  .dash-project-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 40px; height: 2px;
    background: var(--accent);
    opacity: 0;
    transition: opacity .25s;
  }
  .dash-project-card:hover::after { opacity: 1; }

  .dash-project-img-wrap {
    position: relative;
    width: 100%;
    height: 160px;
    overflow: hidden;
    background: rgba(0,255,163,.03);
  }

  .dash-project-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .4s ease;
  }
  .dash-project-card:hover .dash-project-img {
    transform: scale(1.04);
  }

  .dash-project-category {
    position: absolute;
    top: .6rem; right: .6rem;
    font-family: var(--font-mono);
    font-size: .58rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    padding: .18rem .5rem;
    border-radius: 3px;
    background: rgba(5,9,19,.85);
    border: 1px solid var(--border);
    color: var(--accent);
    backdrop-filter: blur(8px);
  }

  .dash-project-body {
    padding: 1rem 1.2rem;
  }

  .dash-project-title {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: .3rem;
  }

  .dash-project-desc {
    font-size: .78rem;
    line-height: 1.6;
    color: var(--muted);
    margin-bottom: .8rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .dash-project-techs {
    display: flex;
    gap: .3rem;
    flex-wrap: wrap;
    margin-bottom: .8rem;
  }

  .dash-project-tech {
    font-family: var(--font-mono);
    font-size: .58rem;
    padding: .15rem .4rem;
    border-radius: 3px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: rgba(255,255,255,.02);
  }

  .dash-project-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: .6rem;
    padding: .8rem 1.2rem;
    border-top: 1px solid var(--border);
    background: rgba(0,255,163,.02);
  }

  .dash-project-links {
    display: flex;
    gap: .5rem;
  }

  .dash-project-link {
    font-family: var(--font-mono);
    font-size: .65rem;
    color: var(--muted);
    text-decoration: none;
    padding: .2rem .5rem;
    border-radius: 3px;
    border: 1px solid transparent;
    transition: all .2s;
  }
  .dash-project-link:hover {
    color: var(--accent);
    border-color: var(--border);
    background: rgba(0,255,163,.05);
  }

  .dash-project-actions {
    display: flex;
    align-items: center;
    gap: .4rem;
  }

  .dash-edit-btn {
    display: inline-flex;
    align-items: center;
    gap: .3rem;
    font-family: var(--font-mono);
    font-size: .65rem;
    padding: .3rem .7rem;
    border-radius: 4px;
    border: 1px solid var(--border);
    background: rgba(0,255,163,.06);
    color: var(--accent);
    cursor: pointer;
    transition: all .2s;
  }
  .dash-edit-btn:hover:not(:disabled) {
    background: rgba(0,255,163,.12);
    border-color: var(--accent);
    box-shadow: 0 0 16px rgba(0,255,163,.1);
  }
  .dash-edit-btn.active {
    background: rgba(0,255,163,.15);
    border-color: var(--accent);
  }
  .dash-edit-btn:disabled {
    opacity: .5;
    cursor: not-allowed;
  }

  .dash-delete-btn {
    display: inline-flex;
    align-items: center;
    gap: .3rem;
    font-family: var(--font-mono);
    font-size: .65rem;
    padding: .3rem .7rem;
    border-radius: 4px;
    border: 1px solid rgba(255,77,106,.2);
    background: rgba(255,77,106,.06);
    color: var(--danger);
    cursor: pointer;
    transition: all .2s;
  }
  .dash-delete-btn:hover:not(:disabled) {
    background: rgba(255,77,106,.15);
    border-color: var(--danger);
    box-shadow: 0 0 16px rgba(255,77,106,.12);
  }
  .dash-delete-btn:disabled {
    opacity: .5;
    cursor: not-allowed;
  }

  .dash-form-card.is-editing {
    border-color: rgba(0,200,255,.35);
    box-shadow: 0 0 40px rgba(0,200,255,.08);
  }

  .dash-form-header-icon.edit {
    background: linear-gradient(135deg, var(--accent2), var(--accent));
  }

  .dash-form-cancel {
    display: inline-flex;
    align-items: center;
    font-family: var(--font-mono);
    font-size: .72rem;
    letter-spacing: .04em;
    padding: .55rem 1rem;
    border-radius: 5px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    transition: all .2s;
  }
  .dash-form-cancel:hover {
    color: var(--text);
    border-color: rgba(255,255,255,.15);
    background: rgba(255,255,255,.03);
  }

  .dash-project-card.is-editing {
    outline: 1px solid rgba(0,200,255,.4);
    box-shadow: 0 0 24px rgba(0,200,255,.1);
  }

  /* ── Empty State ── */
  .dash-empty {
    text-align: center;
    padding: 4rem 2rem;
    border: 1px dashed var(--border);
    border-radius: 12px;
    color: var(--muted);
    font-family: var(--font-mono);
    animation: dashFadeUp .5s ease both;
  }
  .dash-empty-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: .4;
  }
  .dash-empty p {
    font-size: .82rem;
    margin-bottom: .3rem;
  }

  /* ── Keyframes ── */
  @keyframes dashFadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: none; }
  }
  @keyframes dashPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(0,255,163,.5); }
    50%      { box-shadow: 0 0 0 5px transparent; }
  }
`;
