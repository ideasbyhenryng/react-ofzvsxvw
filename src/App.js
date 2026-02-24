<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>FetchIt — Get Anything, From Anywhere</title>
<style>
  :root {
    --dark: #1A0533;
    --mid: #2D1152;
    --accent: #FF6B35;
    --purple: #A855F7;
    --teal: #06D6A0;
    --gold: #FFD166;
    --light: #F8F4FF;
    --white: #FFFFFF;
    --muted: #9B8CB5;
    --red: #EF4444;
    --green: #22C55E;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe U
  /* NAV */
  .navbar {
    background: var(--mid);
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 60px;
    border-bottom: 2px solid var(--accent);
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .logo { display: flex; align-items: center; gap: 8px; }
  .logo-box { background: var(--accent); width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 18px; }
  .logo-text { font-size: 22px; font-weight: 800; }
  .nav-tabs { display: flex; gap: 4px; }
  .nav-tab { padding: 6px 14px; border-radius: 20px; cursor: pointer; font-size: 13px; font-weight: 600; color: var(--muted); transition: all 0.2s; border: none; background: transparent; }
  .nav-tab.active, .nav-tab:hover { background: var(--accent); color: white; }
  .nav-right { display: flex; align-items: center; gap: 10px; }
  .avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--purple); display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; cursor: pointer; border: 2px solid var(--accent); }
  .notif-btn { background: none; border: none; font-size: 18px; cursor: pointer; position: relative; }
  .notif-dot { position: absolute; top: 0; right: 0; width: 8px; height: 8px; border-radius: 50%; background: var(--red); }

  /* SCREENS */
  .screen { display: none; padding: 20px; max-width: 1100px; margin: 0 auto; }
  .screen.active { display: block; }

  /* HERO */
  .hero { text-align: center; padding: 40px 20px 30px; }
  .hero h1 { font-size: clamp(28px, 5vw, 52px); font-weight: 900; line-height: 1.1; margin-bottom: 12px; }
  .hero h1 span { color: var(--accent); }
  .hero p { font-size: 16px; color: var(--muted); max-width: 500px; margin: 0 auto 24px; }
  .hero-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .btn { padding: 12px 24px; border-radius: 30px; font-size: 14px; font-weight: 700; cursor: pointer; border: none; transition: all 0.2s; }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: #e05020; transform: translateY(-1px); }
  .btn-secondary { background: transparent; color: var(--white); border: 2px solid var(--purple); }
  .btn-secondary:hover { background: var(--purple); }
  .btn-sm { padding: 8px 16px; font-size: 12px; }
  .btn-teal { background: var(--teal); color: var(--dark); }
  .btn-ghost { background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2); }
  .btn-danger { background: var(--red); color: white; }

  /* STATS BAR */
  .stats-bar { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 30px; }
  .stat-pill { background: var(--mid); border: 1px solid rgba(168,85,247,0.3); border-radius: 20px; padding: 8px 18px; text-align: center; }
  .stat-pill .num { font-size: 20px; font-weight: 800; color: var(--accent); }
  .stat-pill .lbl { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }

  /* SECTION TITLES */
  .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .section-title { font-size: 18px; font-weight: 700; }
  .section-title span { color: var(--accent); }

  /* GRID */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  @media(max-width: 768px) { .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; } }

  /* CARDS */
  .card { background: var(--mid); border-radius: 16px; padding: 20px; border: 1px solid rgba(168,85,247,0.2); transition: all 0.2s; }
  .card:hover { border-color: var(--accent); transform: translateY(-2px); }
  .card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
  .card-title { font-size: 15px; font-weight: 700; }
  .badge { padding: 3px 10px; border-radius: 12px; font-size: 11px; font-weight: 700; }
  .badge-open { background: rgba(6,214,160,0.2); color: var(--teal); }
  .badge-negotiating { background: rgba(255,209,102,0.2); color: var(--gold); }
  .badge-fulfilled { background: rgba(34,197,94,0.2); color: var(--green); }
  .badge-disputed { background: rgba(239,68,68,0.2); color: var(--red); }
  .badge-pro { background: linear-gradient(135deg, var(--accent), var(--purple)); color: white; }
  .card-desc { font-size: 13px; color: var(--muted); line-height: 1.5; margin-bottom: 14px; }
  .card-meta { display: flex; gap: 12px; flex-wrap: wrap; font-size: 12px; color: var(--muted); }
  .card-meta span { display: flex; align-items: center; gap: 4px; }
  .card-actions { margin-top: 14px; display: flex; gap: 8px; flex-wrap: wrap; }

  /* REQUEST FORM */
  .form-panel { background: var(--mid); border-radius: 20px; padding: 28px; border: 1px solid rgba(168,85,247,0.3); max-width: 680px; margin: 0 auto; }
  .form-panel h2 { font-size: 22px; font-weight: 800; margin-bottom: 6px; }
  .form-panel p.sub { color: var(--muted); font-size: 13px; margin-bottom: 24px; }
  .form-group { margin-bottom: 20px; }
  .form-group label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--light); }
  .form-group input, .form-group textarea, .form-group select {
    width: 100%; background: var(--dark); border: 1.5px solid rgba(168,85,247,0.3); border-radius: 10px;
    padding: 12px 14px; color: white; font-size: 14px; outline: none; transition: border 0.2s;
    font-family: inherit;
  }
  .form-group input:focus, .form-group textarea:focus, .form-group select:focus { border-color: var(--accent); }
  .form-group textarea { min-height: 100px; resize: vertical; }
  .form-group select option { background: var(--dark); }
  .media-upload { border: 2px dashed rgba(168,85,247,0.4); border-radius: 12px; padding: 24px; text-align: center; cursor: pointer; transition: border 0.2s; }
  .media-upload:hover { border-color: var(--accent); }
  .media-upload .icon { font-size: 32px; margin-bottom: 8px; }
  .media-upload p { font-size: 13px; color: var(--muted); }
  .budget-row { display: flex; gap: 12px; }
  .budget-row .form-group { flex: 1; }
  .char-count { font-size: 11px; color: var(--muted); text-align: right; margin-top: 4px; }

  /* SHOPPER LEADERBOARD */
  .leaderboard-item { background: var(--mid); border-radius: 14px; padding: 16px; display: flex; align-items: center; gap: 14px; border: 1px solid rgba(168,85,247,0.2); margin-bottom: 10px; transition: all 0.2s; }
  .leaderboard-item:hover { border-color: var(--accent); }
  .rank { font-size: 18px; font-weight: 900; min-width: 30px; color: var(--muted); }
  .rank.gold { color: var(--gold); }
  .rank.silver { color: #C0C0C0; }
  .rank.bronze { color: #CD7F32; }
  .shopper-avatar { width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; flex-shrink: 0; border: 2px solid var(--accent); }
  .shopper-info { flex: 1; }
  .shopper-name { font-size: 15px; font-weight: 700; }
  .shopper-meta { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .shopper-badges { display: flex; gap: 4px; margin-top: 4px; }
  .mini-badge { font-size: 10px; padding: 2px 8px; border-radius: 8px; font-weight: 700; }
  .star-rating { color: var(--gold); font-size: 13px; }
  .shopper-score { text-align: right; }
  .shopper-score .points { font-size: 18px; font-weight: 800; color: var(--accent); }
  .shopper-score .deliveries { font-size: 11px; color: var(--muted); }

  /* ESCROW PANEL */
  .escrow-panel { background: linear-gradient(135deg, rgba(6,214,160,0.1), rgba(168,85,247,0.1)); border: 1px solid var(--teal); border-radius: 16px; padding: 20px; }
  .escrow-panel h3 { color: var(--teal); font-size: 16px; font-weight: 700; margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
  .escrow-steps { display: flex; flex-direction: column; gap: 10px; }
  .escrow-step { display: flex; align-items: center; gap: 12px; }
  .step-dot { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; flex-shrink: 0; }
  .step-dot.done { background: var(--teal); color: var(--dark); }
  .step-dot.active { background: var(--accent); color: white; }
  .step-dot.pending { background: rgba(255,255,255,0.1); color: var(--muted); border: 1px dashed var(--muted); }
  .step-label { font-size: 13px; }
  .step-label.done { color: var(--teal); }
  .step-label.active { color: var(--accent); font-weight: 600; }
  .step-label.pending { color: var(--muted); }

  /* MODAL */
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 200; display: none; align-items: center; justify-content: center; padding: 20px; }
  .modal-overlay.open { display: flex; }
  .modal { background: var(--mid); border-radius: 20px; padding: 28px; max-width: 520px; width: 100%; border: 1px solid rgba(168,85,247,0.3); max-height: 90vh; overflow-y: auto; }
  .modal h3 { font-size: 20px; font-weight: 800; margin-bottom: 6px; }
  .modal .sub { color: var(--muted); font-size: 13px; margin-bottom: 20px; }
  .modal-close { float: right; background: none; border: none; color: var(--muted); font-size: 20px; cursor: pointer; }

  /* CHAT */
  .chat-window { background: var(--dark); border-radius: 12px; padding: 16px; height: 200px; overflow-y: auto; margin-bottom: 12px; border: 1px solid rgba(168,85,247,0.2); }
  .chat-msg { margin-bottom: 10px; }
  .chat-msg .sender { font-size: 11px; color: var(--muted); margin-bottom: 3px; }
  .chat-bubble { display: inline-block; padding: 8px 14px; border-radius: 14px; font-size: 13px; max-width: 80%; }
  .chat-bubble.me { background: var(--accent); color: white; border-radius: 14px 14px 4px 14px; }
  .chat-bubble.them { background: rgba(255,255,255,0.1); color: white; border-radius: 14px 14px 14px 4px; }
  .chat-right { text-align: right; }
  .chat-input-row { display: flex; gap: 8px; }
  .chat-input-row input { flex: 1; background: rgba(255,255,255,0.08); border: 1px solid rgba(168,85,247,0.3); border-radius: 20px; padding: 9px 16px; color: white; font-size: 13px; outline: none; }
  .chat-input-row button { background: var(--accent); border: none; border-radius: 50%; width: 38px; height: 38px; color: white; cursor: pointer; font-size: 16px; }

  /* TOAST */
  .toast { position: fixed; bottom: 24px; right: 24px; background: var(--teal); color: var(--dark); padding: 12px 20px; border-radius: 12px; font-weight: 700; font-size: 14px; z-index: 300; transform: translateY(100px); opacity: 0; transition: all 0.4s; }
  .toast.show { transform: translateY(0); opacity: 1; }
  .toast.error { background: var(--red); color: white; }

  /* SUBSCRIPTION CARDS */
  .plan-card { background: var(--mid); border-radius: 20px; padding: 24px; border: 2px solid rgba(168,85,247,0.2); text-align: center; position: relative; }
  .plan-card.featured { border-color: var(--accent); }
  .plan-card .featured-tag { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--accent); color: white; padding: 4px 16px; border-radius: 20px; font-size: 11px; font-weight: 800; white-space: nowrap; }
  .plan-card h3 { font-size: 18px; font-weight: 800; margin-bottom: 6px; }
  .plan-card .price { font-size: 36px; font-weight: 900; color: var(--accent); margin: 12px 0 4px; }
  .plan-card .price span { font-size: 14px; color: var(--muted); }
  .plan-feature { text-align: left; font-size: 13px; color: var(--muted); margin: 6px 0; padding-left: 20px; position: relative; }
  .plan-feature::before { content: '✓'; position: absolute; left: 0; color: var(--teal); font-weight: 800; }
  .plan-feature.limited::before { content: '~'; color: var(--gold); }
  .plan-feature.no::before { content: '✗'; color: var(--red); }

  /* PROGRESS BAR */
  .progress-bar { background: rgba(255,255,255,0.1); border-radius: 10px; height: 6px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, var(--accent), var(--purple)); transition: width 1s ease; }

  /* DISPUTE */
  .dispute-timeline { display: flex; flex-direction: column; gap: 12px; }
  .dispute-event { display: flex; gap: 12px; }
  .timeline-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; }
  .timeline-line { width: 1px; background: rgba(255,255,255,0.1); flex-shrink: 0; margin-left: 4px; }
  .timeline-content { font-size: 13px; padding-bottom: 12px; }
  .timeline-content .time { font-size: 11px; color: var(--muted); margin-top: 2px; }

  /* SEARCH */
  .search-bar { display: flex; gap: 10px; margin-bottom: 20px; }
  .search-bar input { flex: 1; background: var(--mid); border: 1.5px solid rgba(168,85,247,0.3); border-radius: 30px; padding: 12px 20px; color: white; font-size: 14px; outline: none; }
  .search-bar input:focus { border-color: var(--accent); }
  .filter-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
  .chip { padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid rgba(168,85,247,0.3); color: var(--muted); background: transparent; transition: all 0.2s; }
  .chip.active { background: var(--accent); color: white; border-color: var(--accent); }

  /* NOTIFICATION */
  .notif-item { background: var(--mid); border-radius: 12px; padding: 14px 16px; margin-bottom: 8px; border: 1px solid rgba(168,85,247,0.2); display: flex; gap: 12px; align-items: flex-start; }
  .notif-icon { font-size: 20px; flex-shrink: 0; }
  .notif-text { font-size: 13px; line-height: 1.5; }
  .notif-time { font-size: 11px; color: var(--muted); margin-top: 4px; }
  .notif-item.unread { border-left: 3px solid var(--accent); }

  /* STATUS INDICATOR */
  .status-indicator { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 5px; }
  .status-green { background: var(--green); }
  .status-yellow { background: var(--gold); }
  .status-red { background: var(--red); }

  /* PROFILE */
  .profile-header { background: linear-gradient(135deg, var(--mid), var(--dark)); border-radius: 20px; padding: 28px; text-align: center; border: 1px solid rgba(168,85,247,0.3); margin-bottom: 20px; }
  .profile-avatar { width: 80px; height: 80px; border-radius: 50%; background: var(--purple); display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; margin: 0 auto 16px; border: 3px solid var(--accent); }
  .profile-badges { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin: 12px 0; }
  .big-badge { display: flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 700; }
  .share-btn { background: linear-gradient(135deg, #833AB4, #FD1D1D, #F77737); border: none; color: white; padding: 8px 20px; border-radius: 20px; font-size: 13px; font-weight: 700; cursor: pointer; margin: 4px; }
  .share-btn.twitter { background: #1DA1F2; }
  .share-btn.linkedin { background: #0077B5; }

  /* DARK OVERLAY on new request */
  .overlay-form { position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 150; display: none; overflow-y: auto; padding: 20px; }
  .overlay-form.open { display: block; }
  .overlay-inner { max-width: 600px; margin: 40px auto; }
</style>
</head>
<body>

<!-- NAVBAR -->
<nav class="navbar">
  <div class="logo">
    <div class="logo-box">F</div>
    <div class="logo-text">etchIt</div>
  </div>
  <div class="nav-tabs">
    <button class="nav-tab active" onclick="showScreen('home')">🏠 Home</button>
    <button class="nav-tab" onclick="showScreen('requests')">📋 Requests</button>
    <button class="nav-tab" onclick="showScreen('shoppers')">🏆 Shoppers</button>
    <button class="nav-tab" onclick="showScreen('profile')">👤 Profile</button>
  </div>
  <div class="nav-right">
    <button class="notif-btn" onclick="showScreen('notifications')">🔔<div class="notif-dot"></div></button>
    <div class="avatar" onclick="showScreen('profile')">MJ</div>
  </div>
</nav>

<!-- HOME SCREEN -->
<div id="screen-home" class="screen active">
  <div class="hero">
    <h1>Get <span>Anything</span><br>From Anywhere</h1>
    <p>Post a request. Let global shoppers compete to fulfill it. Secured by escrow.</p>
    <div class="hero-btns">
      <button class="btn btn-primary" onclick="openRequestForm()">📦 Post a Request</button>
      <button class="btn btn-secondary" onclick="showScreen('requests')">🔍 Browse Requests</button>
    </div>
  </div>

  <div class="stats-bar">
    <div class="stat-pill"><div class="num">12,847</div><div class="lbl">Active Requests</div></div>
    <div class="stat-pill"><div class="num">48,291</div><div class="lbl">Verified Shoppers</div></div>
    <div class="stat-pill"><div class="num">127</div><div class="lbl">Countries</div></div>
    <div class="stat-pill"><div class="num">$2.4M</div><div class="lbl">Total Fulfilled</div></div>
  </div>

  <!-- Recent Requests -->
  <div class="section-header">
    <div class="section-title">🔥 Trending <span>Requests</span></div>
    <button class="btn btn-ghost btn-sm" onclick="showScreen('requests')">View All →</button>
  </div>
  <div class="grid-2">
    <div class="card" onclick="openNegotiationModal('req1')">
      <div class="card-header">
        <div class="card-title">Limited Edition Air Jordan 1 "Lost & Found"</div>
        <span class="badge badge-open">OPEN</span>
      </div>
      <div class="card-desc">Size US 10, Nike box, receipt preferred. Need shipped to Lagos, Nigeria within 3 weeks.</div>
      <div class="card-meta">
        <span>🇺🇸 USA → 🇳🇬 Nigeria</span>
        <span>💰 Budget: $250–$320</span>
        <span>⏰ 3 weeks</span>
        <span>👁️ 34 shoppers viewing</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm">Make Proposal</button>
        <button class="btn btn-ghost btn-sm">💬 12 proposals</button>
      </div>
    </div>
    <div class="card" onclick="openNegotiationModal('req2')">
      <div class="card-header">
        <div class="card-title">Japanese Wagyu A5 Beef (2kg minimum)</div>
        <span class="badge badge-negotiating">NEGOTIATING</span>
      </div>
      <div class="card-desc">Authentic Matsusaka or Kobe beef. Vacuum packed, frozen. Ship to London UK. Timing flexible.</div>
      <div class="card-meta">
        <span>🇯🇵 Japan → 🇬🇧 UK</span>
        <span>💰 Budget: $400–$600</span>
        <span>⏰ Flexible</span>
        <span>👁️ 8 shoppers</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary btn-sm">View Proposals</button>
        <button class="btn btn-ghost btn-sm">In Negotiation</button>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <div class="card-title">Vintage Levi's 501 (80s/90s) - Red Tab</div>
        <span class="badge badge-open">OPEN</span>
      </div>
      <div class="card-desc">Looking for authentic vintage Levi's 501 jeans from USA thrift stores. W32 L32. Any wash. Multiple pairs welcome.</div>
      <div class="card-meta">
        <span>🇺🇸 USA → 🇫🇷 France</span>
        <span>💰 Budget: $40–$80 each</span>
        <span>⏰ 6 weeks</span>
        <span>👁️ 22 shoppers</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm">Make Proposal</button>
        <button class="btn btn-ghost btn-sm">💬 5 proposals</button>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <div class="card-title">PS5 Slim + FIFA 25 Bundle</div>
        <span class="badge badge-fulfilled">FULFILLED ✓</span>
      </div>
      <div class="card-desc">Needed PS5 Slim disk edition + FIFA 25. Shipped from UK to Ghana in 8 days. Perfect condition.</div>
      <div class="card-meta">
        <span>🇬🇧 UK → 🇬🇭 Ghana</span>
        <span>💰 Total: $680</span>
        <span>⏰ Completed</span>
        <span>⭐ 5.0 rating</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-ghost btn-sm">View Details</button>
        <button class="btn btn-teal btn-sm">Request Similar</button>
      </div>
    </div>
  </div>

  <!-- How it works -->
  <br>
  <div class="section-title" style="margin-bottom:16px">⚡ How <span>FetchIt</span> Works</div>
  <div class="grid-4">
    <div style="text-align:center;padding:20px;background:var(--mid);border-radius:16px;">
      <div style="font-size:32px;margin-bottom:8px">📝</div>
      <div style="font-weight:700;margin-bottom:4px">Post Request</div>
      <div style="font-size:12px;color:var(--muted)">Describe what you want with photos or video</div>
    </div>
    <div style="text-align:center;padding:20px;background:var(--mid);border-radius:16px;">
      <div style="font-size:32px;margin-bottom:8px">🤝</div>
      <div style="font-weight:700;margin-bottom:4px">Receive Proposals</div>
      <div style="font-size:12px;color:var(--muted)">Global shoppers compete to fulfill it</div>
    </div>
    <div style="text-align:center;padding:20px;background:var(--mid);border-radius:16px;">
      <div style="font-size:32px;margin-bottom:8px">🔐</div>
      <div style="font-weight:700;margin-bottom:4px">Escrow Payment</div>
      <div style="font-size:12px;color:var(--muted)">Funds held safely until you confirm delivery</div>
    </div>
    <div style="text-align:center;padding:20px;background:var(--mid);border-radius:16px;">
      <div style="font-size:32px;margin-bottom:8px">📦</div>
      <div style="font-weight:700;margin-bottom:4px">Delivered!</div>
      <div style="font-size:12px;color:var(--muted)">Shopper gets paid when you confirm</div>
    </div>
  </div>
</div>

<!-- REQUESTS SCREEN -->
<div id="screen-requests" class="screen">
  <div class="section-header" style="margin-bottom:16px">
    <div class="section-title">📋 All <span>Requests</span></div>
    <button class="btn btn-primary btn-sm" onclick="openRequestForm()">+ New Request</button>
  </div>
  <div class="search-bar">
    <input type="text" placeholder="🔍 Search requests by item, category, country...">
  </div>
  <div class="filter-chips">
    <button class="chip active">All</button>
    <button class="chip" onclick="filterChip(this)">Open</button>
    <button class="chip" onclick="filterChip(this)">Negotiating</button>
    <button class="chip" onclick="filterChip(this)">Electronics</button>
    <button class="chip" onclick="filterChip(this)">Fashion</button>
    <button class="chip" onclick="filterChip(this)">Food & Drink</button>
    <button class="chip" onclick="filterChip(this)">Collectibles</button>
    <button class="chip" onclick="filterChip(this)">High Value $500+</button>
  </div>

  <div style="display:flex;flex-direction:column;gap:12px">
    <div class="card" onclick="openNegotiationModal('req1')">
      <div class="card-header">
        <div>
          <div class="card-title">Limited Edition Air Jordan 1 "Lost & Found"</div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px">Fashion · Footwear · High Demand</div>
        </div>
        <span class="badge badge-open">OPEN</span>
      </div>
      <div class="card-desc">Size US 10, Nike box, receipt preferred. Need shipped to Lagos, Nigeria within 3 weeks. I'm willing to pay fair market price + reasonable commission for sourcing.</div>
      <div class="card-meta">
        <span>🇺🇸 USA → 🇳🇬 Nigeria</span>
        <span>💰 $250–$320</span>
        <span>⏰ 3 weeks</span>
        <span>👤 Posted by @chidi_k</span>
        <span>💬 12 proposals received</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm">📤 Send Proposal</button>
        <button class="btn btn-ghost btn-sm">💬 View Proposals</button>
        <button class="btn btn-ghost btn-sm">📌 Bookmark</button>
      </div>
    </div>

    <div class="card" onclick="openNegotiationModal('req2')">
      <div class="card-header">
        <div>
          <div class="card-title">Rare 1973 Fender Stratocaster — Verified Authentic</div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px">Collectibles · Musical Instruments · High Value</div>
        </div>
        <span class="badge badge-open">OPEN</span>
      </div>
      <div class="card-desc">Looking for a 1970s Fender Stratocaster, preferably Sunburst or Blonde finish. Must come with original case and provenance. Will consider multiple sellers. Ship to Berlin, Germany.</div>
      <div class="card-meta">
        <span>🌍 Worldwide → 🇩🇪 Germany</span>
        <span>💰 $4,000–$8,000</span>
        <span>⏰ 2 months</span>
        <span>👤 @guitar_berlin</span>
        <span>💬 3 proposals</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm">📤 Send Proposal</button>
        <button class="btn btn-ghost btn-sm">💬 View Proposals</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">12 Bottles Pappy Van Winkle 15yr Bourbon</div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px">Food & Drink · Spirits · Premium</div>
        </div>
        <span class="badge badge-negotiating">NEGOTIATING</span>
      </div>
      <div class="card-desc">Need 12 bottles of Pappy Van Winkle 15-year bourbon from the US. Open to different vintages. Ship to Dubai, UAE. Buyer pays all import duties.</div>
      <div class="card-meta">
        <span>🇺🇸 USA → 🇦🇪 UAE</span>
        <span>💰 $3,500–$5,000</span>
        <span>⏰ 5 weeks</span>
        <span>👤 @dubai_collector</span>
        <span>💬 In active negotiation</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-secondary btn-sm">View Status</button>
        <button class="btn btn-ghost btn-sm">🔔 Watch Request</button>
      </div>
    </div>

    <!-- FREE LIMIT WARNING -->
    <div style="background: linear-gradient(135deg, rgba(255,107,53,0.15), rgba(168,85,247,0.15)); border: 1px solid var(--accent); border-radius: 16px; padding: 20px; text-align: center;">
      <div style="font-size: 22px; margin-bottom: 8px;">🔒</div>
      <div style="font-weight: 800; margin-bottom: 6px;">Free Limit Reached</div>
      <div style="font-size: 13px; color: var(--muted); margin-bottom: 16px;">You've viewed 20/20 free requests today. Upgrade to Pro for unlimited access.</div>
      <button class="btn btn-primary" onclick="openPlansModal()">Upgrade to Pro — $19.99/mo</button>
    </div>
  </div>
</div>

<!-- SHOPPERS SCREEN -->
<div id="screen-shoppers" class="screen">
  <div class="section-header" style="margin-bottom:6px">
    <div class="section-title">🏆 <span>Shopper</span> Leaderboard</div>
    <button class="btn btn-ghost btn-sm">🌍 Global ↕</button>
  </div>
  <div style="font-size:13px;color:var(--muted);margin-bottom:20px">The most trusted, top-rated global shoppers on FetchIt</div>

  <div class="leaderboard-item">
    <div class="rank gold">🥇 1</div>
    <div class="shopper-avatar" style="background:linear-gradient(135deg,#FFD700,#FFA500)">AK</div>
    <div class="shopper-info">
      <div class="shopper-name">Amara Kone <span style="font-size:11px;color:var(--gold)">★ FetchIt Legend</span></div>
      <div class="shopper-meta">🇺🇸 New York · 847 deliveries · Member since 2022</div>
      <div class="shopper-badges">
        <span class="mini-badge" style="background:rgba(255,209,102,0.2);color:var(--gold)">🏅 Legend</span>
        <span class="mini-badge" style="background:rgba(6,214,160,0.2);color:var(--teal)">✓ KYC Verified</span>
        <span class="mini-badge" style="background:rgba(168,85,247,0.2);color:var(--purple)">👟 Sneaker Expert</span>
      </div>
    </div>
    <div class="shopper-score">
      <div class="points">9,840 pts</div>
      <div class="star-rating">⭐ 4.97</div>
      <div class="deliveries">847 fulfilled</div>
    </div>
  </div>

  <div class="leaderboard-item">
    <div class="rank silver">🥈 2</div>
    <div class="shopper-avatar" style="background:linear-gradient(135deg,#C0C0C0,#A0A0A0)">TS</div>
    <div class="shopper-info">
      <div class="shopper-name">Tunde Salami <span style="font-size:11px;color:var(--muted)">★ Platinum</span></div>
      <div class="shopper-meta">🇬🇧 London · 612 deliveries · Member since 2023</div>
      <div class="shopper-badges">
        <span class="mini-badge" style="background:rgba(255,107,53,0.2);color:var(--accent)">🏆 Platinum</span>
        <span class="mini-badge" style="background:rgba(6,214,160,0.2);color:var(--teal)">✓ KYC Verified</span>
        <span class="mini-badge" style="background:rgba(168,85,247,0.2);color:var(--purple)">📦 Luxury Verified</span>
      </div>
    </div>
    <div class="shopper-score">
      <div class="points">7,120 pts</div>
      <div class="star-rating">⭐ 4.95</div>
      <div class="deliveries">612 fulfilled</div>
    </div>
  </div>

  <div class="leaderboard-item">
    <div class="rank bronze">🥉 3</div>
    <div class="shopper-avatar" style="background:linear-gradient(135deg,#CD7F32,#A0522D)">YL</div>
    <div class="shopper-info">
      <div class="shopper-name">Yuki Lim <span style="font-size:11px;color:var(--muted)">★ Platinum</span></div>
      <div class="shopper-meta">🇯🇵 Tokyo · 498 deliveries · Member since 2022</div>
      <div class="shopper-badges">
        <span class="mini-badge" style="background:rgba(255,107,53,0.2);color:var(--accent)">🏆 Platinum</span>
        <span class="mini-badge" style="background:rgba(6,214,160,0.2);color:var(--teal)">✓ KYC Verified</span>
        <span class="mini-badge" style="background:rgba(255,209,102,0.2);color:var(--gold)">🇯🇵 Japan Specialist</span>
      </div>
    </div>
    <div class="shopper-score">
      <div class="points">5,890 pts</div>
      <div class="star-rating">⭐ 4.93</div>
      <div class="deliveries">498 fulfilled</div>
    </div>
  </div>

  <div class="leaderboard-item">
    <div class="rank" style="color:var(--muted)">4</div>
    <div class="shopper-avatar" style="background:var(--purple)">RO</div>
    <div class="shopper-info">
      <div class="shopper-name">Rita Osei <span style="font-size:11px;color:var(--muted)">★ Gold</span></div>
      <div class="shopper-meta">🇬🇭 Accra · 287 deliveries · Member since 2023</div>
      <div class="shopper-badges">
        <span class="mini-badge" style="background:rgba(255,209,102,0.2);color:var(--gold)">⭐ Gold</span>
        <span class="mini-badge" style="background:rgba(6,214,160,0.2);color:var(--teal)">✓ KYC Verified</span>
      </div>
    </div>
    <div class="shopper-score">
      <div class="points">3,240 pts</div>
      <div class="star-rating">⭐ 4.91</div>
      <div class="deliveries">287 fulfilled</div>
    </div>
  </div>

  <div class="leaderboard-item">
    <div class="rank" style="color:var(--muted)">5</div>
    <div class="shopper-avatar" style="background:var(--teal);color:var(--dark)">MJ</div>
    <div class="shopper-info">
      <div class="shopper-name">Marcus Johnson <span style="font-size:11px;color:var(--accent)">★ Gold → Platinum soon!</span></div>
      <div class="shopper-meta">🇺🇸 Atlanta · 89 deliveries · Member since 2024 · <strong style="color:var(--accent)">That's You!</strong></div>
      <div class="shopper-badges">
        <span class="mini-badge" style="background:rgba(255,209,102,0.2);color:var(--gold)">⭐ Gold</span>
        <span class="mini-badge" style="background:rgba(6,214,160,0.2);color:var(--teal)">✓ KYC Verified</span>
      </div>
      <div style="margin-top:8px">
        <div style="font-size:11px;color:var(--muted);margin-bottom:3px">111 more deliveries to Platinum</div>
        <div class="progress-bar"><div class="progress-fill" style="width:44%"></div></div>
      </div>
    </div>
    <div class="shopper-score">
      <div class="points">980 pts</div>
      <div class="star-rating">⭐ 4.88</div>
      <div class="deliveries">89 fulfilled</div>
    </div>
  </div>

  <!-- Share Badge -->
  <div style="background:var(--mid);border-radius:16px;padding:20px;margin-top:16px;border:1px solid rgba(255,209,102,0.3);text-align:center;">
    <div style="font-size:24px;margin-bottom:8px">🏅</div>
    <div style="font-weight:800;margin-bottom:4px">Share Your FetchIt Badge</div>
    <div style="font-size:13px;color:var(--muted);margin-bottom:14px">Show the world you're a trusted global shopper</div>
    <button class="share-btn" onclick="showToast('Badge shared to Instagram!')">📷 Instagram</button>
    <button class="share-btn twitter" onclick="showToast('Badge shared to X (Twitter)!')">🐦 Twitter/X</button>
    <button class="share-btn linkedin" onclick="showToast('Badge shared to LinkedIn!')">💼 LinkedIn</button>
  </div>
</div>

<!-- PROFILE SCREEN -->
<div id="screen-profile" class="screen">
  <div class="profile-header">
    <div class="profile-avatar">MJ</div>
    <div style="font-size:22px;font-weight:800;">Marcus Johnson</div>
    <div style="font-size:13px;color:var(--muted);margin-top:4px">@marcus_fetchit · Atlanta, USA 🇺🇸</div>
    <div class="profile-badges">
      <div class="big-badge" style="background:rgba(255,209,102,0.2);color:var(--gold)">⭐ Gold Shopper</div>
      <div class="big-badge" style="background:rgba(6,214,160,0.2);color:var(--teal)">✓ KYC Verified</div>
      <div class="big-badge" style="background:rgba(255,107,53,0.2);color:var(--accent)">💎 Pro Member</div>
    </div>
    <div style="display:flex;gap:24px;justify-content:center;margin:16px 0;">
      <div style="text-align:center"><div style="font-size:22px;font-weight:800;color:var(--accent)">89</div><div style="font-size:12px;color:var(--muted)">Deliveries</div></div>
      <div style="text-align:center"><div style="font-size:22px;font-weight:800;color:var(--accent)">⭐4.88</div><div style="font-size:12px;color:var(--muted)">Rating</div></div>
      <div style="text-align:center"><div style="font-size:22px;font-weight:800;color:var(--accent)">$8,240</div><div style="font-size:12px;color:var(--muted)">Earned</div></div>
    </div>
    <button class="btn btn-primary btn-sm" onclick="openPlansModal()">⬆️ Upgrade Subscription</button>
  </div>

  <div class="grid-2">
    <div class="card">
      <div style="font-weight:700;margin-bottom:12px">🗂️ My Active Requests (3)</div>
      <div style="font-size:13px;color:var(--muted);margin-bottom:8px"><span class="status-indicator status-yellow"></span>Air Jordan 1 — Awaiting proposals</div>
      <div style="font-size:13px;color:var(--muted);margin-bottom:8px"><span class="status-indicator status-green"></span>Wagyu Beef — In escrow 🔐</div>
      <div style="font-size:13px;color:var(--muted)"><span class="status-indicator status-yellow"></span>Vintage Camera — 2 proposals</div>
      <div class="card-actions"><button class="btn btn-ghost btn-sm" onclick="showScreen('requests')">View All</button></div>
    </div>
    <div class="card">
      <div style="font-weight:700;margin-bottom:12px">💰 Earnings Breakdown</div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px"><span style="color:var(--muted)">This Month</span><span style="color:var(--teal);font-weight:700">+$1,240</span></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px"><span style="color:var(--muted)">Last Month</span><span style="color:var(--teal);font-weight:700">+$980</span></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px"><span style="color:var(--muted)">Pending Escrow</span><span style="color:var(--gold);font-weight:700">$340</span></div>
      <div style="font-size:11px;color:var(--muted);margin-top:8px">Next payout: March 1, 2025</div>
    </div>
  </div>

  <div style="margin-top:16px">
    <div style="font-weight:700;margin-bottom:12px">⚙️ Account Settings</div>
    <div class="grid-2">
      <button class="btn btn-ghost" style="justify-content:flex-start;padding:14px 18px;border-radius:12px;text-align:left;display:flex;align-items:center;gap:10px;" onclick="showToast('Profile settings coming soon!')">👤 Edit Profile</button>
      <button class="btn btn-ghost" style="justify-content:flex-start;padding:14px 18px;border-radius:12px;text-align:left;display:flex;align-items:center;gap:10px;" onclick="showToast('Verification portal opening!')">🛡️ KYC Verification</button>
      <button class="btn btn-ghost" style="justify-content:flex-start;padding:14px 18px;border-radius:12px;text-align:left;display:flex;align-items:center;gap:10px;" onclick="openPlansModal()">💎 Subscription Plan</button>
      <button class="btn btn-ghost" style="justify-content:flex-start;padding:14px 18px;border-radius:12px;text-align:left;display:flex;align-items:center;gap:10px;" onclick="openDisputeModal()">⚖️ My Disputes</button>
      <button class="btn btn-ghost" style="justify-content:flex-start;padding:14px 18px;border-radius:12px;text-align:left;display:flex;align-items:center;gap:10px;" onclick="showToast('Payment settings opening!')">💳 Payment & Escrow</button>
      <button class="btn btn-ghost" style="justify-content:flex-start;padding:14px 18px;border-radius:12px;text-align:left;display:flex;align-items:center;gap:10px;" onclick="showToast('Notification settings opening!')">🔔 Notifications</button>
    </div>
  </div>
</div>

<!-- NOTIFICATIONS SCREEN -->
<div id="screen-notifications" class="screen">
  <div class="section-header" style="margin-bottom:16px">
    <div class="section-title">🔔 <span>Notifications</span></div>
    <button class="btn btn-ghost btn-sm" onclick="showToast('All notifications marked as read!')">Mark all read</button>
  </div>
  <div class="notif-item unread">
    <div class="notif-icon">💬</div>
    <div>
      <div class="notif-text"><strong>New Proposal:</strong> Amara Kone has submitted a proposal on your Air Jordan request — $285 + $35 commission, 2-week delivery.</div>
      <div class="notif-time">2 minutes ago</div>
    </div>
  </div>
  <div class="notif-item unread">
    <div class="notif-icon">🔐</div>
    <div>
      <div class="notif-text"><strong>Escrow Update:</strong> Payment of $540 for your Wagyu Beef request has been held in escrow. Delivery expected within 10 days.</div>
      <div class="notif-time">1 hour ago</div>
    </div>
  </div>
  <div class="notif-item unread">
    <div class="notif-icon">⭐</div>
    <div>
      <div class="notif-text"><strong>Badge Progress:</strong> You're 111 deliveries away from achieving Platinum status! Keep going!</div>
      <div class="notif-time">3 hours ago</div>
    </div>
  </div>
  <div class="notif-item">
    <div class="notif-icon">✅</div>
    <div>
      <div class="notif-text"><strong>Delivery Confirmed:</strong> Your PS5 request has been marked as delivered. $680 released from escrow. Thank you for using FetchIt!</div>
      <div class="notif-time">Yesterday</div>
    </div>
  </div>
  <div class="notif-item">
    <div class="notif-icon">⚖️</div>
    <div>
      <div class="notif-text"><strong>Dispute Resolved:</strong> Your dispute on vintage camera request has been resolved in your favor. $120 refunded to your wallet.</div>
      <div class="notif-time">2 days ago</div>
    </div>
  </div>
  <div class="notif-item">
    <div class="notif-icon">📢</div>
    <div>
      <div class="notif-text"><strong>Sponsored:</strong> Need luxury goods from France? Connect with our Certified Paris Shoppers — now featuring next-day DHL delivery!</div>
      <div class="notif-time">3 days ago</div>
    </div>
  </div>
</div>

<!-- =================== MODALS =================== -->

<!-- New Request Form Overlay -->
<div class="overlay-form" id="request-form-overlay">
  <div class="overlay-inner">
    <div class="form-panel">
      <button onclick="closeRequestForm()" style="float:right;background:none;border:none;color:var(--muted);font-size:22px;cursor:pointer;">✕</button>
      <h2>📦 Post a Request</h2>
      <p class="sub">Describe what you want and let global shoppers compete to find it</p>

      <div class="form-group">
        <label>Request Title *</label>
        <input type="text" id="req-title" placeholder="e.g. Nike Air Jordan 1 Retro High OG, Size 10 US" maxlength="100" oninput="updateCharCount('req-title','title-count',100)">
        <div class="char-count"><span id="title-count">0</span>/100</div>
      </div>

      <div class="form-group">
        <label>Detailed Description *</label>
        <textarea id="req-desc" placeholder="Be specific! Include color, size, brand, condition (new/used), any special requirements, preferred store or source, etc." maxlength="1000" oninput="updateCharCount('req-desc','desc-count',1000)"></textarea>
        <div class="char-count"><span id="desc-count">0</span>/1000</div>
      </div>

      <div class="form-group">
        <label>Category</label>
        <select>
          <option>Fashion & Footwear</option>
          <option>Electronics & Tech</option>
          <option>Food & Beverages</option>
          <option>Collectibles & Art</option>
          <option>Books & Media</option>
          <option>Health & Beauty</option>
          <option>Home & Living</option>
          <option>Luxury Goods</option>
          <option>Other</option>
        </select>
      </div>

      <div class="form-group">
        <label>Source Location (Where to get it)</label>
        <input type="text" placeholder="e.g. United States, Japan, UK — Any Country">
      </div>

      <div class="form-group">
        <label>Delivery Destination *</label>
        <input type="text" placeholder="e.g. Lagos, Nigeria">
      </div>

      <div class="budget-row">
        <div class="form-group">
          <label>Min Budget (USD)</label>
          <input type="number" placeholder="$0">
        </div>
        <div class="form-group">
          <label>Max Budget (USD)</label>
          <input type="number" placeholder="$500">
        </div>
        <div class="form-group">
          <label>Deadline</label>
          <input type="date">
        </div>
      </div>

      <div class="form-group">
        <label>Attach Photos or Video (Optional)</label>
        <div class="media-upload" onclick="showToast('Media upload feature ready!')">
          <div class="icon">📎</div>
          <p>Click to upload images or video of what you want</p>
          <p style="font-size:11px;margin-top:4px">Max 5 images or 1 video (30s)</p>
        </div>
      </div>

      <div class="form-group">
        <label>Visibility</label>
        <select>
          <option>Public — All shoppers can see and bid</option>
          <option>Pro Shoppers Only (Gold+ verified)</option>
        </select>
      </div>

      <div style="display:flex;gap:10px">
        <button class="btn btn-primary" style="flex:1" onclick="submitRequest()">🚀 Post Request</button>
        <button class="btn btn-ghost" onclick="closeRequestForm()">Cancel</button>
      </div>
    </div>
  </div>
</div>

<!-- Negotiation Modal -->
<div class="modal-overlay" id="negotiation-modal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('negotiation-modal')">✕</button>
    <h3>Air Jordan 1 "Lost & Found"</h3>
    <p class="sub">Request by @chidi_k · 🇺🇸 USA → 🇳🇬 Nigeria · Budget: $250–$320</p>

    <div style="display:flex;gap:10px;margin-bottom:20px">
      <div style="flex:1;background:var(--dark);border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:var(--accent)">$285</div>
        <div style="font-size:11px;color:var(--muted)">Item Cost</div>
      </div>
      <div style="flex:1;background:var(--dark);border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:var(--accent)">$35</div>
        <div style="font-size:11px;color:var(--muted)">Commission</div>
      </div>
      <div style="flex:1;background:var(--dark);border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:var(--teal)">$320</div>
        <div style="font-size:11px;color:var(--muted)">Total Escrow</div>
      </div>
    </div>

    <div class="chat-window" id="chat-window">
      <div class="chat-msg">
        <div class="sender">Amara Kone (Shopper) — 🥇 Legend</div>
        <div class="chat-bubble them">Hi! I can source this in NYC. I know exactly where to find Lost & Found. $285 item + $35 commission = $320 total. 14-day delivery. Interested?</div>
      </div>
      <div class="chat-msg chat-right">
        <div class="sender">You (@chidi_k)</div>
        <div class="chat-bubble me">That looks good! Can you confirm it'll come with the original box and receipt?</div>
      </div>
      <div class="chat-msg">
        <div class="sender">Amara Kone</div>
        <div class="chat-bubble them">Absolutely! I'll source from authorized retailers only. Box + receipt guaranteed. I'm a Legend-tier shopper with 847 deliveries — you're in safe hands. ✅</div>
      </div>
    </div>

    <div class="chat-input-row" style="margin-bottom:16px">
      <input type="text" id="chat-input" placeholder="Type your message..." onkeypress="sendChat(event)">
      <button onclick="sendChatBtn()">➤</button>
    </div>

    <div class="escrow-panel">
      <h3>🔐 Escrow Status</h3>
      <div class="escrow-steps">
        <div class="escrow-step"><div class="step-dot done">✓</div><div class="step-label done">Request Posted</div></div>
        <div class="escrow-step"><div class="step-dot done">✓</div><div class="step-label done">Shopper Engaged & Negotiating</div></div>
        <div class="escrow-step"><div class="step-dot active">3</div><div class="step-label active">Fund Escrow ($320) — Awaiting your action</div></div>
        <div class="escrow-step"><div class="step-dot pending">4</div><div class="step-label pending">Shopper Fulfills & Ships</div></div>
        <div class="escrow-step"><div class="step-dot pending">5</div><div class="step-label pending">You Confirm Delivery</div></div>
        <div class="escrow-step"><div class="step-dot pending">6</div><div class="step-label pending">Escrow Released to Shopper</div></div>
      </div>
    </div>

    <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">
      <button class="btn btn-primary" style="flex:1" onclick="fundEscrow()">🔐 Fund Escrow ($320)</button>
      <button class="btn btn-ghost btn-sm" onclick="showToast('Request re-opened for more proposals!')">🔄 Reopen Request</button>
      <button class="btn btn-danger btn-sm" onclick="openDisputeModal()">⚖️ Dispute</button>
    </div>
  </div>
</div>

<!-- Plans Modal -->
<div class="modal-overlay" id="plans-modal">
  <div class="modal" style="max-width:700px">
    <button class="modal-close" onclick="closeModal('plans-modal')">✕</button>
    <h3>⬆️ Upgrade Your Plan</h3>
    <p class="sub">Unlock unlimited requests, views, and premium features</p>
    <div class="grid-3" style="margin-top:8px">
      <div class="plan-card">
        <h3>Free</h3>
        <div style="font-size:12px;color:var(--muted);margin-bottom:8px">Get started today</div>
        <div class="price">$0<span>/mo</span></div>
        <div class="plan-feature limited">3 active requests max</div>
        <div class="plan-feature limited">20 request views/day</div>
        <div class="plan-feature limited">5 active proposals</div>
        <div class="plan-feature no">No ad-free experience</div>
        <div class="plan-feature no">No priority visibility</div>
        <div style="margin-top:16px"><button class="btn btn-ghost" style="width:100%">Current Plan</button></div>
      </div>
      <div class="plan-card featured">
        <div class="featured-tag">⭐ MOST POPULAR</div>
        <h3 style="color:var(--accent)">Pro</h3>
        <div style="font-size:12px;color:var(--muted);margin-bottom:8px">For power users</div>
        <div class="price">$19.99<span>/mo</span></div>
        <div class="plan-feature">Unlimited requests & views</div>
        <div class="plan-feature">Priority in shopper search</div>
        <div class="plan-feature">Ad-free experience</div>
        <div class="plan-feature">Advanced analytics</div>
        <div class="plan-feature">Badge unlock access</div>
        <div style="margin-top:16px"><button class="btn btn-primary" style="width:100%" onclick="subscribePro()">Upgrade to Pro</button></div>
      </div>
      <div class="plan-card">
        <h3>Business</h3>
        <div style="font-size:12px;color:var(--muted);margin-bottom:8px">For teams & enterprises</div>
        <div class="price">$49.99<span>/mo</span></div>
        <div class="plan-feature">Everything in Pro</div>
        <div class="plan-feature">Team accounts (5 seats)</div>
        <div class="plan-feature">API access</div>
        <div class="plan-feature">Dedicated account manager</div>
        <div class="plan-feature">SLA support</div>
        <div style="margin-top:16px"><button class="btn btn-secondary" style="width:100%" onclick="showToast('Business plan — contact sales@fetchit.app')">Contact Sales</button></div>
      </div>
    </div>
  </div>
</div>

<!-- Dispute Modal -->
<div class="modal-overlay" id="dispute-modal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('dispute-modal')">✕</button>
    <h3>⚖️ Dispute Resolution Center</h3>
    <p class="sub">FetchIt's 3-tier resolution system protects both buyers and shoppers</p>

    <div style="background:rgba(239,68,68,0.1);border:1px solid var(--red);border-radius:12px;padding:16px;margin-bottom:16px;">
      <div style="font-weight:700;color:var(--red);margin-bottom:6px">⚠️ Active Dispute — Vintage Camera</div>
      <div style="font-size:13px;color:var(--muted)">Reported: Item arrived with scratched lens. Shopper claims item was as described.</div>
    </div>

    <div class="dispute-timeline">
      <div class="dispute-event">
        <div>
          <div class="timeline-dot" style="background:var(--teal)"></div>
          <div class="timeline-line" style="height:40px"></div>
        </div>
        <div class="timeline-content">
          <div style="font-weight:600">✅ Tier 1: Automated Review — Completed</div>
          <div style="color:var(--muted);font-size:12px">Evidence reviewed. Case escalated to mediation due to conflicting claims.</div>
          <div class="time">2 days ago</div>
        </div>
      </div>
      <div class="dispute-event">
        <div>
          <div class="timeline-dot" style="background:var(--gold)"></div>
          <div class="timeline-line" style="height:40px"></div>
        </div>
        <div class="timeline-content">
          <div style="font-weight:600;color:var(--gold)">⏳ Tier 2: Community Mediation — In Progress</div>
          <div style="color:var(--muted);font-size:12px">Mediator @tunji_arbiter (Platinum) reviewing photo evidence submitted by both parties.</div>
          <div class="time">In progress — Expected resolution in 24hrs</div>
        </div>
      </div>
      <div class="dispute-event">
        <div>
          <div class="timeline-dot" style="background:rgba(255,255,255,0.2);border:1px dashed var(--muted)"></div>
        </div>
        <div class="timeline-content">
          <div style="font-weight:600;color:var(--muted)">🔒 Tier 3: FetchIt Arbitration — Standby</div>
          <div style="color:var(--muted);font-size:12px">Available if community mediation fails. Final and binding.</div>
        </div>
      </div>
    </div>

    <div style="margin-top:20px">
      <div style="font-weight:700;margin-bottom:10px">Submit Additional Evidence</div>
      <textarea style="width:100%;background:var(--dark);border:1px solid rgba(168,85,247,0.3);border-radius:10px;padding:12px;color:white;font-size:13px;min-height:80px;font-family:inherit;" placeholder="Describe the issue with additional detail, add timestamps, tracking numbers, etc."></textarea>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn btn-primary btn-sm" onclick="showToast('Evidence submitted to mediator!')">Submit Evidence</button>
        <button class="btn btn-ghost btn-sm" onclick="showToast('Media upload for evidence!')">📎 Attach Photos</button>
      </div>
    </div>
  </div>
</div>

<!-- Toast -->
<div class="toast" id="toast"></div>

<script>
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  const screenMap = { home: 0, requests: 1, shoppers: 2, profile: 3, notifications: 4 };
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.add('active');
  const tabs = document.querySelectorAll('.nav-tab');
  if (screenMap[name] !== undefined && tabs[screenMap[name]]) {
    tabs[screenMap[name]].classList.add('active');
  }
  window.scrollTo(0, 0);
}

function openRequestForm() {
  document.getElementById('request-form-overlay').classList.add('open');
}
function closeRequestForm() {
  document.getElementById('request-form-overlay').classList.remove('open');
}

function openNegotiationModal(id) {
  document.getElementById('negotiation-modal').classList.add('open');
}
function openPlansModal() {
  document.getElementById('plans-modal').classList.add('open');
}
function openDisputeModal() {
  closeModal('negotiation-modal');
  document.getElementById('dispute-modal').classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});
document.getElementById('request-form-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeRequestForm();
});

function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (isError ? ' error' : '');
  setTimeout(() => t.className = 'toast', 3000);
}

function submitRequest() {
  const title = document.getElementById('req-title').value.trim();
  if (!title) { showToast('Please add a request title!', true); return; }
  closeRequestForm();
  showToast('🎉 Request posted! Shoppers are viewing it now.');
  setTimeout(() => showScreen('requests'), 500);
}

function fundEscrow() {
  closeModal('negotiation-modal');
  showToast('🔐 Escrow funded! $320 secured. Shopper notified.');
}

function subscribePro() {
  closeModal('plans-modal');
  showToast('⭐ Upgraded to Pro! Unlimited access unlocked!');
}

function filterChip(el) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function updateCharCount(inputId, countId, max) {
  const val = document.getElementById(inputId).value.length;
  document.getElementById(countId).textContent = val;
}

function sendChat(e) {
  if (e.key === 'Enter') sendChatBtn();
}

function sendChatBtn() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  const window = document.getElementById('chat-window');
  window.innerHTML += `<div class="chat-msg chat-right"><div class="sender">You</div><div class="chat-bubble me">${msg}</div></div>`;
  input.value = '';
  window.scrollTop = window.scrollHeight;
  setTimeout(() => {
    const responses = [
      "Perfect! I'll source it from Foot Locker and Nike store. Ready to proceed once escrow is funded.",
      "Great question! I can have it ready for shipping within 3 business days of payment.",
      "Understood! I'll send you tracking once shipped. My 847 deliveries speak for themselves. 💪"
    ];
    const r = responses[Math.floor(Math.random() * responses.length)];
    window.innerHTML += `<div class="chat-msg"><div class="sender">Amara Kone</div><div class="chat-bubble them">${r}</div></div>`;
    window.scrollTop = window.scrollHeight;
  }, 1000);
}

// Animate progress bar on load
setTimeout(() => {
  document.querySelectorAll('.progress-fill').forEach(el => {
    const w = el.style.width;
    el.style.width = '0%';
    setTimeout(() => el.style.width = w, 100);
  });
}, 500);
</script>
</body>
</html>

