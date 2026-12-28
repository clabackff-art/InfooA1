<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>INFO A1 - Admin Panel</title>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --accent: #a855f7;
      --accent-light: #c084fc;
      --accent-dark: #9333ea;
      --accent-soft: rgba(168, 85, 247, 0.18);
      --accent-glow: rgba(168, 85, 247, 0.45);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'JetBrains Mono', monospace;
    }

    body {
      min-height: 100vh;
      background-color: #050508;
      background-image: radial-gradient(#161622 1px, transparent 1px);
      background-size: 18px 18px;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 18px 16px 96px;
    }

    .app {
      width: 100%;
      max-width: 440px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .hidden {
      display: none !important;
    }

    /* LOGIN SCREEN */
    .login-wrap {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 390px;
    }

    .chamfer-card {
      background: #232334;
      padding: 1.5px;
      clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
    }

    .card-inner {
      background: #0b0b12;
      padding: 16px;
      clip-path: polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px));
    }

    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 2px 6px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-logo {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, var(--accent), var(--accent-dark));
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 12px;
      color: #ffffff;
      overflow: hidden;
      flex-shrink: 0;
      clip-path: polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px));
      box-shadow: 0 0 12px var(--accent-glow);
    }

    .brand-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .brand-name {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    .btn-logout {
      background: #231419;
      border: 1px solid #4c232f;
      color: #f87171;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 7px 11px;
      cursor: pointer;
      text-transform: uppercase;
      clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
    }

    .label-muted {
      font-size: 9px;
      letter-spacing: 1.5px;
      color: #7c7c96;
      text-transform: uppercase;
      display: block;
      margin-bottom: 10px;
    }

    .field-label {
      font-size: 8px;
      letter-spacing: 1.2px;
      color: #9ca3af;
      text-transform: uppercase;
      display: block;
      margin: 8px 0 4px;
    }

    .input-field, .textarea-field {
      width: 100%;
      background: #12121d;
      border: 1px solid #2b2b42;
      color: #ffffff;
      padding: 10px 12px;
      font-size: 11px;
      outline: none;
      transition: 0.2s;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
    }

    .textarea-field {
      resize: vertical;
      min-height: 68px;
      line-height: 1.45;
    }

    .input-field:focus, .textarea-field:focus {
      border-color: var(--accent);
    }

    .btn-primary {
      width: 100%;
      background: linear-gradient(90deg, var(--accent-dark), var(--accent-light));
      color: #0b0b12;
      border: none;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 12px;
      cursor: pointer;
      text-transform: uppercase;
      clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
      transition: 0.2s;
    }

    .btn-primary:hover {
      filter: brightness(1.08);
    }

    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: #171726;
      border: 1px solid #2b2b42;
      color: #e2e8f0;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.8px;
      padding: 9px 12px;
      cursor: pointer;
      text-transform: uppercase;
      clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
      transition: 0.2s;
    }

    .btn-secondary:hover {
      border-color: var(--accent);
      color: var(--accent-light);
    }

    .btn-danger-full {
      width: 100%;
      background: #231419;
      border: 1px solid #4c232f;
      color: #f87171;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 11px;
      cursor: pointer;
      text-transform: uppercase;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
      transition: 0.2s;
    }

    .btn-danger-full:hover {
      background: #361822;
      border-color: #ef4444;
    }

    .btn-row {
      display: flex;
      gap: 8px;
      margin-top: 10px;
    }

    /* STATS */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }

    .stat-box {
      background: #10101a;
      border: 1px solid #232334;
      padding: 12px 10px;
      text-align: center;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
    }

    .stat-val {
      font-size: 16px;
      font-weight: 700;
      color: var(--accent-light);
    }

    .stat-lbl {
      font-size: 8px;
      color: #7c7c96;
      letter-spacing: 1px;
      margin-top: 4px;
      text-transform: uppercase;
    }

    /* TOGGLE SWITCH */
    .switch-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #1a1a28;
    }

    .switch-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .switch-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .switch-title {
      font-size: 12px;
      font-weight: 700;
      color: #f8fafc;
    }

    .switch-sub {
      font-size: 9px;
      color: #7c7c96;
    }

    .toggle-btn {
      width: 48px;
      height: 26px;
      background: #1a1a28;
      border: 1px solid #2b2b42;
      position: relative;
      cursor: pointer;
      transition: 0.25s;
      clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px));
    }

    .toggle-btn::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      background: #64748b;
      transition: 0.25s;
    }

    .toggle-btn.on {
      background: rgba(239, 68, 68, 0.2);
      border-color: #ef4444;
    }

    .toggle-btn.on::after {
      left: 25px;
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444;
    }

    /* THEME & BRANDING */
    .color-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }

    .color-picker {
      width: 44px;
      height: 38px;
      border: 1px solid #2b2b42;
      background: #12121d;
      cursor: pointer;
      padding: 2px;
      flex-shrink: 0;
    }

    .swatch-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }

    .swatch {
      width: 26px;
      height: 26px;
      border: 1px solid #2b2b42;
      cursor: pointer;
      clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px));
    }

    .upload-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .thumb-preview {
      width: 48px;
      height: 48px;
      background: #12121d;
      border: 1px solid #2b2b42;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 13px;
      overflow: hidden;
      flex-shrink: 0;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
    }

    .thumb-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .upload-actions {
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
    }

    .upload-btns {
      display: flex;
      gap: 6px;
    }

    /* NOTIFICATIONS & LOGS */
    .notif-item, .log-item, .reseller-item {
      background: #10101a;
      border: 1px solid #232334;
      padding: 10px;
      margin-top: 8px;
      clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
    }

    .notif-head, .log-head, .reseller-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
    }

    .notif-title, .log-aksi, .reseller-name {
      font-size: 10.5px;
      font-weight: 700;
      color: var(--accent-light);
    }

    .log-aksi.login { color: #4ade80; }
    .log-aksi.warn { color: #f87171; }
    .log-aksi.key { color: #38bdf8; }

    .notif-time, .log-time {
      font-size: 8px;
      color: #64748b;
    }

    .notif-body, .log-body, .reseller-meta {
      font-size: 9.5px;
      color: #cbd5e1;
      line-height: 1.45;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .log-device {
      font-size: 8px;
      color: #64748b;
      margin-top: 3px;
    }

    .reseller-saldo {
      font-size: 11px;
      font-weight: 700;
      color: #4ade80;
    }

    .reseller-actions {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      margin-top: 8px;
    }

    .check-box-ok {
      margin-top: 6px;
      padding: 8px 10px;
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid rgba(34, 197, 94, 0.4);
      color: #4ade80;
      font-size: 9.5px;
      clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
    }

    .check-box-err {
      margin-top: 6px;
      padding: 8px 10px;
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.4);
      color: #f87171;
      font-size: 9.5px;
      clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
    }

    .filter-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }

    .filter-chip {
      background: #12121d;
      border: 1px solid #2b2b42;
      color: #94a3b8;
      font-size: 8.5px;
      font-weight: 700;
      padding: 6px 8px;
      cursor: pointer;
      text-transform: uppercase;
      clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px));
    }

    .filter-chip.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent-light);
    }

    .log-scroll {
      max-height: 360px;
      overflow-y: auto;
      padding-right: 2px;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 9.5px;
      padding: 6px 0;
      border-bottom: 1px solid #1a1a28;
      gap: 8px;
    }

    .info-row:last-child {
      border-bottom: none;
    }

    .info-key {
      color: #7c7c96;
    }

    .info-val {
      color: #e2e8f0;
      font-weight: 600;
      text-align: right;
      word-break: break-all;
    }

    /* DURATION CHIPS */
    .chip-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin: 10px 0 12px;
    }

    .chip {
      background: #12121d;
      border: 1px solid #2b2b42;
      color: #cbd5e1;
      font-size: 10px;
      font-weight: 700;
      padding: 9px 6px;
      cursor: pointer;
      text-align: center;
      transition: 0.2s;
      clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
    }

    .chip.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent-light);
    }

    .gen-row {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
    }

    .btn-gen {
      background: #19152b;
      border: 1px solid var(--accent-dark);
      color: var(--accent-light);
      font-size: 10px;
      font-weight: 700;
      padding: 0 14px;
      cursor: pointer;
      white-space: nowrap;
      clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
    }

    /* KEY LIST */
    .search-row {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
    }

    .bulk-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }

    .btn-bulk {
      background: #141422;
      border: 1px solid #2b2b42;
      color: #e2e8f0;
      font-size: 9px;
      font-weight: 700;
      padding: 7px 10px;
      cursor: pointer;
      text-transform: uppercase;
    }

    .btn-bulk.danger {
      background: #231419;
      border-color: #4c232f;
      color: #f87171;
    }

    .confirm-bar {
      background: #1d1016;
      border: 1px solid #ef4444;
      padding: 10px 12px;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 10px;
    }

    .key-item {
      background: #10101a;
      border: 1px solid #232334;
      padding: 12px;
      margin-bottom: 10px;
      clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    }

    .key-item:last-child {
      margin-bottom: 0;
    }

    .key-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
      gap: 8px;
    }

    .key-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .key-code {
      font-size: 13px;
      font-weight: 700;
      color: #f8fafc;
      letter-spacing: 1px;
      word-break: break-all;
    }

    .badge {
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 3px 7px;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .badge.active {
      color: #4ade80;
      background: rgba(34, 197, 94, 0.12);
      border: 1px solid rgba(34, 197, 94, 0.35);
    }

    .badge.off {
      color: #f87171;
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.35);
    }

    .badge.info {
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
    }

    .key-meta {
      font-size: 9px;
      color: #7c7c96;
      line-height: 1.5;
      margin-bottom: 10px;
    }

    .key-actions {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }

    .btn-sm {
      background: #171726;
      border: 1px solid #2b2b42;
      color: #e2e8f0;
      font-size: 9px;
      font-weight: 700;
      padding: 7px 4px;
      cursor: pointer;
      text-transform: uppercase;
      transition: 0.2s;
    }

    .btn-sm:hover {
      border-color: var(--accent);
      color: var(--accent-light);
    }

    .btn-sm.ok {
      color: #4ade80;
      border-color: rgba(34, 197, 94, 0.4);
    }

    .btn-sm.danger {
      color: #f87171;
      border-color: #4c232f;
    }

    .btn-sm.danger:hover {
      background: #361822;
      border-color: #ef4444;
    }

    /* BOTTOM NAV (6 TABS) */
    .bottom-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: rgba(8, 8, 13, 0.96);
      border-top: 1px solid #1e1e2e;
      backdrop-filter: blur(8px);
      display: flex;
      justify-content: center;
      z-index: 50;
    }

    .nav-inner {
      width: 100%;
      max-width: 440px;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
    }

    .nav-item {
      background: transparent;
      border: none;
      border-top: 2px solid transparent;
      color: #64647d;
      padding: 12px 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-size: 7.5px;
      font-weight: 700;
      cursor: pointer;
      transition: 0.2s;
      white-space: nowrap;
    }

    .nav-item.active {
      color: var(--accent-light);
      border-top-color: var(--accent);
    }

    .toast {
      position: fixed;
      top: 16px;
      left: 50%;
      transform: translateX(-50%) translateY(-20px);
      background: #141422;
      border: 1px solid var(--accent);
      color: #ffffff;
      font-size: 10px;
      padding: 8px 16px;
      opacity: 0;
      pointer-events: none;
      transition: 0.25s;
      z-index: 120;
      clip-path: polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px));
    }

    .toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .empty-msg {
      font-size: 10px;
      color: #64748b;
      text-align: center;
      padding: 16px 0;
    }

    .helper-note {
      font-size: 8.5px;
      color: #7c7c96;
      line-height: 1.45;
      margin-top: 8px;
    }
  </style>
</head>
<body>
  <div class="toast" id="toast">Berhasil!</div>

  <!-- LOGIN ADMIN (SUPABASE AUTH) -->
  <div class="login-wrap" id="loginWrap">
    <div class="chamfer-card" style="width:100%;">
      <div class="card-inner">
        <div class="brand" style="margin-bottom:16px;">
          <div class="brand-logo" id="loginBrandLogo">A1</div>
          <span class="brand-name" id="loginBrandName">ADMIN PANEL</span>
        </div>
        <span class="label-muted">LOGIN SUPABASE AUTH</span>
        <span class="field-label">EMAIL ADMIN</span>
        <input type="email" class="input-field" id="adminEmailInput" placeholder="admin@email.com" autocomplete="username" style="margin-bottom:8px;" />
        <span class="field-label">PASSWORD</span>
        <input type="password" class="input-field" id="adminPassInput" placeholder="Password..." autocomplete="current-password" style="margin-bottom:12px;" />
        <button type="button" class="btn-primary" id="btnAdminLogin">MASUK</button>
        <p id="loginErr" style="color:#f87171;font-size:10px;margin-top:10px;display:none;">Email atau password salah!</p>
      </div>
    </div>
  </div>

  <!-- MAIN ADMIN DASHBOARD -->
  <main class="app hidden" id="adminApp">
    <header class="topbar">
      <div class="brand">
        <div class="brand-logo" id="topBrandLogo">A1</div>
        <span class="brand-name" id="topBrandName">INFO A1</span>
      </div>
      <button type="button" class="btn-logout" id="btnAdminLogout">KELUAR</button>
    </header>

    <!-- TAB: HOME -->
    <div id="tabHome" class="app" style="gap:14px;">
      <section class="stats-grid">
        <div class="stat-box">
          <div class="stat-val" id="statTotal">0</div>
          <div class="stat-lbl">TOTAL KEY</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" id="statActive">0</div>
          <div class="stat-lbl">AKTIF</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" id="statMaint">0/2</div>
          <div class="stat-lbl">MAINT.</div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">SAKLAR MAINTENANCE PLATFORM</span>
          <div class="switch-row">
            <div class="switch-info">
              <span class="switch-title">Android (CEB)</span>
              <span class="switch-sub" id="androidStatusText">Normal (terbuka untuk user)</span>
            </div>
            <button type="button" class="toggle-btn" id="toggleAndroid" aria-label="Toggle Android Maintenance"></button>
          </div>
          <div class="switch-row">
            <div class="switch-info">
              <span class="switch-title">iOS / iPhone (SEB)</span>
              <span class="switch-sub" id="iosStatusText">Normal (terbuka untuk user)</span>
            </div>
            <button type="button" class="toggle-btn" id="toggleIos" aria-label="Toggle iOS Maintenance"></button>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">NOTIFIKASI KE USER</span>
          <span class="field-label">JUDUL NOTIF</span>
          <input type="text" class="input-field" id="notifTitleInput" placeholder="Contoh: Update Link Ujian" />
          <span class="field-label">PESAN</span>
          <textarea class="textarea-field" id="notifBodyInput" placeholder="Tulis pesan untuk semua user..."></textarea>
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSendNotif" style="flex:1;">KIRIM NOTIF</button>
            <button type="button" class="btn-secondary" id="btnClearNotif" style="color:#f87171;border-color:#4c232f;">HAPUS SEMUA</button>
          </div>
          <div id="adminNotifList" style="margin-top:10px;">
            <div class="empty-msg">Belum ada notifikasi.</div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB: RESELLER -->
    <div id="tabReseller" class="app hidden" style="gap:14px;">
      <!-- STATS RESELLER -->
      <section class="stats-grid">
        <div class="stat-box">
          <div class="stat-val" id="resStatCount">0</div>
          <div class="stat-lbl">RESELLER</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" id="resStatSaldo" style="font-size:12px;">Rp0</div>
          <div class="stat-lbl">TOTAL SALDO</div>
        </div>
        <div class="stat-box">
          <div class="stat-val" id="resStatSold">0</div>
          <div class="stat-lbl">KEY TERJUAL</div>
        </div>
      </section>

      <!-- BUAT AKUN RESELLER -->
      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">+ BUAT AKUN RESELLER</span>
          <span class="field-label">NAMA RESELLER</span>
          <input type="text" class="input-field" id="resCreateNama" placeholder="Contoh: Budi Store" />
          <span class="field-label">EMAIL</span>
          <input type="email" class="input-field" id="resCreateEmail" placeholder="budi@email.com" />
          <span class="field-label">PASSWORD (MIN. 6 KARAKTER)</span>
          <input type="password" class="input-field" id="resCreatePass" placeholder="Password akun..." />
          <span class="field-label">SALDO AWAL (RP)</span>
          <input type="number" class="input-field" id="resCreateSaldo" placeholder="0" min="0" />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnCreateReseller">BUAT AKUN RESELLER</button>
          </div>
          <p class="helper-note">* Pembuatan akun memakai Supabase Auth signUp tanpa memutus sesi admin. Pastikan opsi <b>Confirm email</b> dimatikan jika ingin reseller langsung bisa login, atau aktifkan konfirmasi via dashboard Supabase.</p>
        </div>
      </section>

      <!-- DAFTAR RESELLER & KELOLA SALDO -->
      <section class="chamfer-card">
        <div class="card-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
            <span class="label-muted" style="margin-bottom:0;">DAFTAR RESELLER</span>
            <button type="button" class="btn-sm" id="btnReloadResellers" style="padding:5px 8px;font-size:8px;">REFRESH</button>
          </div>
          <input type="text" class="input-field" id="searchResellerInput" placeholder="Cari nama atau email reseller..." style="margin-bottom:8px;" />
          <div id="resellerListContainer">
            <div class="empty-msg">Memuat data reseller...</div>
          </div>
        </div>
      </section>

      <!-- TRANSFER SALDO ANTAR PENGGUNA -->
      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">TRANSFER SALDO (RPC)</span>
          <span class="field-label">EMAIL TUJUAN</span>
          <div class="gen-row" style="margin-bottom:4px;">
            <input type="email" class="input-field" id="tfEmailInput" placeholder="budi@email.com" />
            <button type="button" class="btn-gen" id="btnCekPenerima">CEK</button>
          </div>
          <div id="tfCheckResult" class="hidden"></div>
          <span class="field-label">NOMINAL (RP)</span>
          <input type="number" class="input-field" id="tfNominalInput" placeholder="Contoh: 10000" min="1" />
          <span class="field-label">CATATAN (OPSIONAL)</span>
          <input type="text" class="input-field" id="tfCatatanInput" placeholder="Contoh: Bonus penjualan" />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSubmitTransfer">KIRIM SALDO</button>
          </div>
        </div>
      </section>

      <!-- RIWAYAT PEMBELIAN KEY RESELLER -->
      <section class="chamfer-card">
        <div class="card-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
            <span class="label-muted" style="margin-bottom:0;">RIWAYAT PEMBELIAN RESELLER</span>
            <button type="button" class="btn-sm" id="btnReloadResPurchases" style="padding:5px 8px;font-size:8px;">REFRESH</button>
          </div>
          <div class="filter-row" id="resPurchaseFilters">
            <button type="button" class="filter-chip active" data-pkg="semua">Semua</button>
            <button type="button" class="filter-chip" data-pkg="6 JAM">6 JAM</button>
            <button type="button" class="filter-chip" data-pkg="3 HARI">3 HARI</button>
            <button type="button" class="filter-chip" data-pkg="7 HARI">7 HARI</button>
          </div>
          <input type="text" class="input-field" id="searchResPurchaseInput" placeholder="Cari kode key, nama, atau email..." style="margin-bottom:8px;" />
          <div class="log-scroll" id="resPurchaseList">
            <div class="empty-msg">Memuat riwayat pembelian...</div>
          </div>
        </div>
      </section>

      <!-- RIWAYAT TRANSFER SALDO -->
      <section class="chamfer-card">
        <div class="card-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
            <span class="label-muted" style="margin-bottom:0;">RIWAYAT TRANSFER SALDO</span>
            <button type="button" class="btn-sm" id="btnReloadTransfers" style="padding:5px 8px;font-size:8px;">REFRESH</button>
          </div>
          <div class="log-scroll" id="resTransferList">
            <div class="empty-msg">Memuat riwayat transfer...</div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB: TEMA -->
    <div id="tabTema" class="app hidden" style="gap:14px;">
      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">WARNA TEMA (SUPABASE)</span>
          <div class="color-row">
            <input type="color" class="color-picker" id="themeColorPicker" value="#a855f7" />
            <input type="text" class="input-field" id="themeColorHex" value="#a855f7" maxlength="7" />
          </div>
          <div class="swatch-row">
            <button type="button" class="swatch" data-color="#a855f7" style="background:#a855f7;" title="Ungu"></button>
            <button type="button" class="swatch" data-color="#38bdf8" style="background:#38bdf8;" title="Cyan"></button>
            <button type="button" class="swatch" data-color="#10b981" style="background:#10b981;" title="Hijau"></button>
            <button type="button" class="swatch" data-color="#ef4444" style="background:#ef4444;" title="Merah"></button>
            <button type="button" class="swatch" data-color="#f59e0b" style="background:#f59e0b;" title="Amber"></button>
            <button type="button" class="swatch" data-color="#ec4899" style="background:#ec4899;" title="Pink"></button>
          </div>
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSaveThemeColor" style="flex:1;">SIMPAN WARNA</button>
            <button type="button" class="btn-secondary" id="btnResetThemeColor">RESET</button>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">BRAND / HEADER (INFO A1)</span>
          <div class="upload-row">
            <div class="thumb-preview" id="brandThumb">A1</div>
            <div class="upload-actions">
              <div class="upload-btns">
                <label class="btn-secondary" style="text-align:center;flex:1;">
                  UPLOAD FOTO
                  <input type="file" accept="image/*" id="brandFileInput" class="hidden" />
                </label>
                <button type="button" class="btn-secondary" id="btnResetBrandLogo">RESET</button>
              </div>
              <input type="text" class="input-field" id="brandLogoUrlInput" placeholder="Atau URL foto logo..." />
            </div>
          </div>
          <span class="field-label">TEKS LOGO (CADANGAN)</span>
          <input type="text" class="input-field" id="brandLogoTextInput" maxlength="3" placeholder="A1" />
          <span class="field-label">NAMA BRAND</span>
          <input type="text" class="input-field" id="brandNameInput" placeholder="INFO A1" />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSaveBrand">SIMPAN BRAND</button>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">ANDROID (CEB)</span>
          <div class="upload-row">
            <div class="thumb-preview" id="androidThumb">CEB</div>
            <div class="upload-actions">
              <div class="upload-btns">
                <label class="btn-secondary" style="text-align:center;flex:1;">
                  UPLOAD FOTO
                  <input type="file" accept="image/*" id="androidFileInput" class="hidden" />
                </label>
                <button type="button" class="btn-secondary" id="btnResetAndroidIcon">RESET</button>
              </div>
              <input type="text" class="input-field" id="androidIconUrlInput" placeholder="Atau URL ikon Android..." />
            </div>
          </div>
          <span class="field-label">NAMA</span>
          <input type="text" class="input-field" id="androidNameInput" placeholder="CEB - CBT Exam Browser" />
          <span class="field-label">BIO</span>
          <input type="text" class="input-field" id="androidBioInput" placeholder="Platform aktif: Android (CEB)" />
          <span class="field-label">LINK KLIK TOMBOL ANDROID</span>
          <input type="text" class="input-field" id="androidUrlInput" placeholder="https://..." />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSaveAndroid">SIMPAN ANDROID</button>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">iOS / iPHONE (SEB)</span>
          <div class="upload-row">
            <div class="thumb-preview" id="iosThumb">SEB</div>
            <div class="upload-actions">
              <div class="upload-btns">
                <label class="btn-secondary" style="text-align:center;flex:1;">
                  UPLOAD FOTO
                  <input type="file" accept="image/*" id="iosFileInput" class="hidden" />
                </label>
                <button type="button" class="btn-secondary" id="btnResetIosIcon">RESET</button>
              </div>
              <input type="text" class="input-field" id="iosIconUrlInput" placeholder="Atau URL ikon iOS..." />
            </div>
          </div>
          <span class="field-label">NAMA</span>
          <input type="text" class="input-field" id="iosNameInput" placeholder="SEB - Safe Exam Browser" />
          <span class="field-label">BIO</span>
          <input type="text" class="input-field" id="iosBioInput" placeholder="Platform aktif: iOS / iPhone (.seb)" />
          <span class="field-label">LINK KLIK TOMBOL LOGIN</span>
          <input type="text" class="input-field" id="iosUrlInput" placeholder="sebs://..." />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSaveIos">SIMPAN iOS</button>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">WEB 2 — ANDROID ONLY (CEB)</span>
          <div class="upload-row">
            <div class="thumb-preview" id="web2Thumb">CEB</div>
            <div class="upload-actions">
              <div class="upload-btns">
                <label class="btn-secondary" style="text-align:center;flex:1;">
                  UPLOAD FOTO
                  <input type="file" accept="image/*" id="web2FileInput" class="hidden" />
                </label>
                <button type="button" class="btn-secondary" id="btnResetWeb2Icon">RESET</button>
              </div>
              <input type="text" class="input-field" id="web2IconUrlInput" placeholder="Atau URL ikon Web 2..." />
            </div>
          </div>
          <span class="field-label">NAMA</span>
          <input type="text" class="input-field" id="web2NameInput" placeholder="CEB - CBT Exam Browser" />
          <span class="field-label">BIO</span>
          <input type="text" class="input-field" id="web2BioInput" placeholder="Platform aktif: Android (CEB)" />
          <span class="field-label">LINK KLIK TOMBOL ANDROID</span>
          <input type="text" class="input-field" id="web2UrlInput" placeholder="https://..." />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSaveWeb2">SIMPAN WEB 2</button>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">SALURAN WHATSAPP</span>
          <span class="field-label">LINK URL SALURAN WA</span>
          <input type="text" class="input-field" id="waUrlInput" placeholder="https://whatsapp.com/channel/..." />
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnSaveWaUrl">SIMPAN URL WA</button>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB: BUAT KEY -->
    <div id="tabBuat" class="hidden">
      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">+ BUAT KEY BARU</span>
          <div class="gen-row">
            <input type="text" class="input-field" id="newKeyInput" placeholder="Contoh: A1-889201" />
            <button type="button" class="btn-gen" id="btnRandomKey">ACAK</button>
          </div>
          <div class="chip-grid" id="durationChips">
            <button type="button" class="chip" data-hours="6" data-label="6 JAM">6 JAM</button>
            <button type="button" class="chip" data-hours="12" data-label="12 JAM">12 JAM</button>
            <button type="button" class="chip active" data-hours="24" data-label="1 HARI">1 HARI</button>
            <button type="button" class="chip" data-hours="72" data-label="3 HARI">3 HARI</button>
            <button type="button" class="chip" data-hours="168" data-label="7 HARI">7 HARI</button>
          </div>
          <button type="button" class="btn-primary" id="btnCreateKey">SIMPAN KEY KE SUPABASE</button>
        </div>
      </section>
    </div>

    <!-- TAB: KEY -->
    <div id="tabKey" class="hidden">
      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">DAFTAR KEY (<span id="keyCount">0</span>)</span>
          <div class="search-row">
            <input type="text" class="input-field" id="searchKeyInput" placeholder="Cari Kode_kunci..." />
            <button type="button" class="btn-gen" id="btnReloadKeys">REFRESH</button>
          </div>

          <div class="bulk-bar">
            <button type="button" class="btn-bulk" id="btnSelectAll">PILIH SEMUA</button>
            <button type="button" class="btn-bulk danger" id="btnBulkDelete" disabled>HAPUS TERPILIH (0)</button>
          </div>

          <div class="confirm-bar hidden" id="bulkConfirmBar">
            <span id="bulkConfirmText">Hapus key terpilih?</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-sm danger" id="btnConfirmBulkDelete">YA, HAPUS</button>
              <button type="button" class="btn-sm" id="btnCancelBulkDelete">BATAL</button>
            </div>
          </div>

          <div id="keyListContainer">
            <div class="empty-msg">Memuat data dari Supabase...</div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB: AKUN -->
    <div id="tabAkun" class="app hidden" style="gap:14px;">
      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">INFO SESI ADMIN</span>
          <div class="info-row">
            <span class="info-key">Role</span>
            <span class="info-val">Super Admin</span>
          </div>
          <div class="info-row">
            <span class="info-key">Email</span>
            <span class="info-val" id="sessionEmailInfo">-</span>
          </div>
          <div class="info-row">
            <span class="info-key">Auth</span>
            <span class="info-val" style="color:#4ade80;">Aktif (Supabase Auth)</span>
          </div>
          <div class="info-row">
            <span class="info-key">Database</span>
            <span class="info-val">rjiyfdllgmwbrcdpwydd</span>
          </div>
          <div class="info-row">
            <span class="info-key">Perangkat</span>
            <span class="info-val" id="sessionDeviceInfo">-</span>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">GANTI PASSWORD ADMIN (SUPABASE AUTH)</span>
          <input type="password" class="input-field" id="newPassInput" placeholder="Password baru (min. 6 karakter)..." style="margin-bottom:10px;" />
          <button type="button" class="btn-primary" id="btnChangePass">SIMPAN PASSWORD BARU</button>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
            <span class="label-muted" style="margin-bottom:0;">RIWAYAT LOGIN & TINDAKAN</span>
            <button type="button" class="btn-sm" id="btnReloadLogs" style="padding:5px 8px;font-size:8px;">REFRESH</button>
          </div>
          <div class="filter-row" id="logFilters">
            <button type="button" class="filter-chip active" data-cat="semua">Semua</button>
            <button type="button" class="filter-chip" data-cat="login">Login</button>
            <button type="button" class="filter-chip" data-cat="key">Key</button>
            <button type="button" class="filter-chip" data-cat="sistem">Sistem</button>
          </div>
          <div class="log-scroll" id="adminLogList">
            <div class="empty-msg">Memuat riwayat log...</div>
          </div>
        </div>
      </section>

      <section class="chamfer-card">
        <div class="card-inner">
          <span class="label-muted">SESI & KEAMANAN</span>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn-secondary" id="btnRefreshAll">REFRESH KONEKSI SUPABASE</button>
            <button type="button" class="btn-danger-full" id="btnLogoutAkun">KELUAR DARI ADMIN PANEL</button>
          </div>
        </div>
      </section>
    </div>
  </main>

  <nav class="bottom-nav hidden" id="adminNav">
    <div class="nav-inner">
      <button type="button" class="nav-item active" data-tab="home">
        <span>Home</span>
      </button>
      <button type="button" class="nav-item" data-tab="reseller">
        <span>Reseller</span>
      </button>
      <button type="button" class="nav-item" data-tab="tema">
        <span>Tema</span>
      </button>
      <button type="button" class="nav-item" data-tab="buat">
        <span>Buat Key</span>
      </button>
      <button type="button" class="nav-item" data-tab="key">
        <span>Key</span>
      </button>
      <button type="button" class="nav-item" data-tab="akun">
        <span>Akun</span>
      </button>
    </div>
  </nav>

  <script>
    const SUPABASE_URL = "https://rjiyfdllgmwbrcdpwydd.supabase.co";
    const SUPABASE_KEY = "sb_publishable_fPO3MmJEPo-uww8NnP1BSA_gVxm1ojd";
    const DEFAULT_THEME_COLOR = "#a855f7";
    const AUTH_STORAGE_KEY = "infoa1_auth_session";

    const PACKAGE_PRICES = {
      "6 JAM": 3000,
      "3 HARI": 8000,
      "7 HARI": 15000,
    };

    const toastEl = document.getElementById("toast");
    let toastTimer = null;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
    }

    function formatRp(num) {
      return "Rp" + Number(num || 0).toLocaleString("id-ID");
    }

    // AUTH SESSION HELPERS
    let authSession = null;

    function loadStoredSession() {
      try {
        const raw = localStorage.getItem(AUTH_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.access_token) return parsed;
      } catch (_) {}
      return null;
    }

    function saveSession(sessionObj) {
      authSession = sessionObj;
      if (sessionObj) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionObj));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }

    function getAuthHeaders(extra = {}) {
      const token = (authSession && authSession.access_token) ? authSession.access_token : SUPABASE_KEY;
      return {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...extra,
      };
    }

    function getDeviceSummary() {
      const ua = navigator.userAgent || "";
      let os = "Unknown OS";
      if (/Android/i.test(ua)) os = "Android";
      else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
      else if (/Windows/i.test(ua)) os = "Windows";
      else if (/Mac OS/i.test(ua)) os = "macOS";
      else if (/Linux/i.test(ua)) os = "Linux";

      let browser = "Browser";
      if (/Edg/i.test(ua)) browser = "Edge";
      else if (/Chrome/i.test(ua)) browser = "Chrome";
      else if (/Safari/i.test(ua)) browser = "Safari";
      else if (/Firefox/i.test(ua)) browser = "Firefox";
      return `${browser} • ${os}`;
    }

    document.getElementById("sessionDeviceInfo").textContent = getDeviceSummary();

    async function refreshAuthSession() {
      if (!authSession || !authSession.refresh_token) return false;
      try {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refresh_token: authSession.refresh_token }),
        });
        if (!res.ok) return false;
        const data = await res.json();
        if (data && data.access_token) {
          saveSession(data);
          return true;
        }
      } catch (_) {}
      return false;
    }

    async function authFetch(url, options = {}) {
      const makeHeaders = () => getAuthHeaders(options.headers || {});
      let res = await fetch(url, { ...options, headers: makeHeaders() });
      if (res.status === 401 && authSession && authSession.refresh_token) {
        const refreshed = await refreshAuthSession();
        if (refreshed) {
          res = await fetch(url, { ...options, headers: makeHeaders() });
        }
      }
      return res;
    }

    async function rpcCall(fnName, bodyObj) {
      const res = await authFetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
        method: "POST",
        body: JSON.stringify(bodyObj || {}),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error((data && (data.message || data.error)) || `HTTP ${res.status}`);
      }
      return data;
    }

    // AUDIT LOGGING (admin_logs)
    let allLogs = [];
    let currentLogCat = "semua";

    async function logAdminAction(aksi, kategori, detail) {
      if (!authSession || !authSession.access_token) return;
      try {
        await authFetch(`${SUPABASE_URL}/rest/v1/admin_logs`, {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            aksi,
            kategori,
            detail: detail || "",
            device_info: getDeviceSummary(),
          }),
        });
      } catch (_) {}
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function formatDate(iso) {
      if (!iso) return "-";
      const dt = new Date(iso);
      if (Number.isNaN(dt.getTime())) return "-";
      return dt.toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    function renderLogs() {
      const container = document.getElementById("adminLogList");
      const filtered = currentLogCat === "semua"
        ? allLogs
        : allLogs.filter(l => String(l.kategori || "").toLowerCase() === currentLogCat);

      if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-msg">Belum ada riwayat pada kategori ini.</div>`;
        return;
      }

      container.innerHTML = filtered.map(item => {
        const aksi = String(item.aksi || "-");
        let cls = "";
        if (aksi === "LOGIN_OK" || aksi === "GANTI_PASS") cls = "login";
        else if (aksi === "LOGIN_GAGAL" || aksi.includes("HAPUS") || aksi === "LOGOUT") cls = "warn";
        else if (item.kategori === "key") cls = "key";

        return `
          <div class="log-item">
            <div class="log-head">
              <span class="log-aksi ${cls}">${escapeHtml(aksi)}</span>
              <span class="log-time">${formatDate(item.created_at)}</span>
            </div>
            <div class="log-body">${escapeHtml(item.detail || "-")}</div>
            <div class="log-device">${escapeHtml(item.device_info || "-")}</div>
          </div>
        `;
      }).join("");
    }

    async function loadLogs() {
      const container = document.getElementById("adminLogList");
      container.innerHTML = `<div class="empty-msg">Memuat riwayat log...</div>`;
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/admin_logs?select=*&order=created_at.desc&limit=50`);
        if (!res.ok) throw new Error(`HTTP ${res.status} (pastikan sudah login & policy admin_logs aktif)`);
        allLogs = await res.json();
        renderLogs();
      } catch (err) {
        container.innerHTML = `<div class="empty-msg">${escapeHtml(err.message)}</div>`;
      }
    }

    document.querySelectorAll("#logFilters .filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#logFilters .filter-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentLogCat = btn.dataset.cat;
        renderLogs();
      });
    });

    document.getElementById("btnReloadLogs").addEventListener("click", () => {
      loadLogs();
      showToast("Riwayat log diperbarui!");
    });

    // COLOR HELPERS
    function adjustHex(hex, amount) {
      const clean = (hex || DEFAULT_THEME_COLOR).replace("#", "");
      if (!/^[0-9a-fA-F]{6}$/.test(clean)) return hex;
      const num = parseInt(clean, 16);
      const r = Math.min(255, Math.max(0, (num >> 16) + amount));
      const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
      const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
      return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    function hexToRgba(hex, alpha) {
      const clean = (hex || DEFAULT_THEME_COLOR).replace("#", "");
      if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(168,85,247,${alpha})`;
      const num = parseInt(clean, 16);
      return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
    }

    function applyThemeColor(hex) {
      const valid = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : DEFAULT_THEME_COLOR;
      const root = document.documentElement.style;
      root.setProperty("--accent", valid);
      root.setProperty("--accent-light", adjustHex(valid, 28));
      root.setProperty("--accent-dark", adjustHex(valid, -28));
      root.setProperty("--accent-soft", hexToRgba(valid, 0.18));
      root.setProperty("--accent-glow", hexToRgba(valid, 0.45));
      document.getElementById("themeColorPicker").value = valid;
      document.getElementById("themeColorHex").value = valid;
    }

    // LOGIN STATE (SUPABASE AUTH)
    const loginWrapEl = document.getElementById("loginWrap");
    const adminAppEl = document.getElementById("adminApp");
    const adminNavEl = document.getElementById("adminNav");
    const adminEmailInputEl = document.getElementById("adminEmailInput");
    const adminPassInputEl = document.getElementById("adminPassInput");
    const loginErrEl = document.getElementById("loginErr");
    const btnAdminLoginEl = document.getElementById("btnAdminLogin");
    const sessionEmailInfoEl = document.getElementById("sessionEmailInfo");

    function showAdmin() {
      loginWrapEl.classList.add("hidden");
      adminAppEl.classList.remove("hidden");
      adminNavEl.classList.remove("hidden");
      sessionEmailInfoEl.textContent = (authSession && authSession.user && authSession.user.email)
        ? authSession.user.email
        : "-";
      loadSettings();
      loadKeys();
      loadLogs();
      loadResellers();
      loadTransfers();
    }

    function showLogin() {
      adminAppEl.classList.add("hidden");
      adminNavEl.classList.add("hidden");
      loginWrapEl.classList.remove("hidden");
      adminPassInputEl.value = "";
    }

    async function doLogout() {
      await logAdminAction("LOGOUT", "login", "Keluar dari panel admin");
      try {
        if (authSession && authSession.access_token) {
          await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
            method: "POST",
            headers: getAuthHeaders(),
          });
        }
      } catch (_) {}
      saveSession(null);
      sessionStorage.removeItem("infoa1_admin_ok");
      showLogin();
    }

        async function verifyAdminRole(session) {
      const uid = session && session.user && session.user.id;
      const token = session && session.access_token;
      if (!uid || !token) return false;
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(uid)}&select=role`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (!res.ok) return false;
        const rows = await res.json();
        return Array.isArray(rows) && rows.length > 0 && rows[0].role === "admin";
      } catch (_) {
        return false;
      }
    }

    async function rejectNonAdmin(session, msg = "Akses ditolak: akun ini bukan admin.") {
      try {
        if (session && session.access_token) {
          await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
            method: "POST",
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${session.access_token}`,
            },
          });
        }
      } catch (_) {}
      saveSession(null);
      sessionStorage.removeItem("infoa1_admin_ok");
      showLogin();
      loginErrEl.textContent = msg;
      loginErrEl.style.display = "block";
    }

    // Check existing session on page load
    (async function initAuth() {
      const stored = loadStoredSession();
      if (!stored) return;
      authSession = stored;
      const nowSec = Math.floor(Date.now() / 1000);
      if (stored.expires_at && nowSec >= stored.expires_at - 30) {
        const ok = await refreshAuthSession();
        if (!ok) {
          saveSession(null);
          showLogin();
          return;
        }
      }
      const isAdmin = await verifyAdminRole(authSession);
      if (!isAdmin) {
        await rejectNonAdmin(authSession, "Akses ditolak: sesi ini bukan akun admin.");
        return;
      }
      showAdmin();
    })();

    btnAdminLoginEl.addEventListener("click", async () => {
      const email = adminEmailInputEl.value.trim();
      const pass = adminPassInputEl.value;
      if (!email || !pass) {
        loginErrEl.textContent = "Masukkan email dan password dulu!";
        loginErrEl.style.display = "block";
        return;
      }

      btnAdminLoginEl.disabled = true;
      loginErrEl.style.display = "none";
      try {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password: pass }),
        });

        const data = await res.json();
        if (!res.ok || !data.access_token) {
          const msg = (data && (data.error_description || data.msg || data.error)) || "Email atau password salah!";
          loginErrEl.textContent = msg;
          loginErrEl.style.display = "block";
          return;
        }

        const isAdmin = await verifyAdminRole(data);
        if (!isAdmin) {
          await rejectNonAdmin(data, "Akses ditolak: akun reseller tidak boleh masuk ke panel admin.");
          return;
        }

        saveSession(data);
        localStorage.removeItem("infoa1_admin_pass");
        sessionStorage.removeItem("infoa1_admin_ok");
        await logAdminAction("LOGIN_OK", "login", `Masuk via Supabase Auth (${email})`);
        showAdmin();
      } catch (err) {
        loginErrEl.textContent = "Gagal login ke Supabase: " + err.message;
        loginErrEl.style.display = "block";
      } finally {
        btnAdminLoginEl.disabled = false;
      }
    });

    adminEmailInputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") adminPassInputEl.focus();
    });

    adminPassInputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") btnAdminLoginEl.click();
    });

    document.getElementById("btnAdminLogout").addEventListener("click", doLogout);
    document.getElementById("btnLogoutAkun").addEventListener("click", doLogout);

    document.getElementById("btnRefreshAll").addEventListener("click", () => {
      loadSettings();
      loadKeys();
      loadLogs();
      loadResellers();
      loadTransfers();
      showToast("Koneksi Supabase diperbarui!");
    });

    // TABS
    const tabHomeEl = document.getElementById("tabHome");
    const tabResellerEl = document.getElementById("tabReseller");
    const tabTemaEl = document.getElementById("tabTema");
    const tabBuatEl = document.getElementById("tabBuat");
    const tabKeyEl = document.getElementById("tabKey");
    const tabAkunEl = document.getElementById("tabAkun");

    document.querySelectorAll("#adminNav .nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#adminNav .nav-item").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const t = btn.dataset.tab;
        tabHomeEl.classList.toggle("hidden", t !== "home");
        tabResellerEl.classList.toggle("hidden", t !== "reseller");
        tabTemaEl.classList.toggle("hidden", t !== "tema");
        tabBuatEl.classList.toggle("hidden", t !== "buat");
        tabKeyEl.classList.toggle("hidden", t !== "key");
        tabAkunEl.classList.toggle("hidden", t !== "akun");
        if (t === "akun") loadLogs();
        if (t === "reseller") {
          loadResellers();
          loadTransfers();
          renderResPurchases();
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // =========================================================
    // RESELLER MODULE (PROFILES, SALDO, TRANSFER, RIWAYAT BELI)
    // =========================================================
    let allProfiles = [];
    let allTransfers = [];
    let currentPkgFilter = "semua";

    function updateResellerStats() {
      const resellers = allProfiles.filter(p => p.role !== "admin");
      const totalSaldo = resellers.reduce((acc, p) => acc + Number(p.saldo || 0), 0);
      document.getElementById("resStatCount").textContent = String(resellers.length);
      document.getElementById("resStatSaldo").textContent = formatRp(totalSaldo);

      const resellerIds = new Set(resellers.map(r => r.id));
      const soldCount = allKeys.filter(k => k.created_by && resellerIds.has(k.created_by)).length;
      document.getElementById("resStatSold").textContent = String(soldCount);
    }

    function renderResellers() {
      const container = document.getElementById("resellerListContainer");
      const q = document.getElementById("searchResellerInput").value.trim().toLowerCase();
      const filtered = allProfiles.filter(p =>
        String(p.nama || "").toLowerCase().includes(q) ||
        String(p.email || "").toLowerCase().includes(q)
      );

      updateResellerStats();

      if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-msg">Belum ada akun reseller ditemukan.</div>`;
        return;
      }

      container.innerHTML = filtered.map(p => {
        const displayName = p.nama || (p.email ? p.email.split("@")[0] : "Reseller");
        const isAdmin = p.role === "admin";
        const safeId = escapeHtml(p.id);
        const safeName = String(displayName).replace(/'/g, "\\'");
        return `
          <div class="reseller-item">
            <div class="reseller-head">
              <div>
                <span class="reseller-name">${escapeHtml(displayName)}</span>
                <span class="badge ${isAdmin ? "info" : "active"}" style="margin-left:6px;">${isAdmin ? "ADMIN" : "RESELLER"}</span>
              </div>
              <span class="reseller-saldo">${formatRp(p.saldo)}</span>
            </div>
            <div class="reseller-meta">${escapeHtml(p.email || "-")}</div>
            <div class="reseller-actions">
              <button type="button" class="btn-sm ok" onclick="adjustSaldo('${safeId}', '${safeName}', 1)">+ SALDO</button>
              <button type="button" class="btn-sm danger" onclick="adjustSaldo('${safeId}', '${safeName}', -1)">- SALDO</button>
              <button type="button" class="btn-sm" onclick="editResellerName('${safeId}', '${safeName}')">NAMA</button>
            </div>
          </div>
        `;
      }).join("");
    }

    async function loadResellers() {
      const container = document.getElementById("resellerListContainer");
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/profiles?select=*&order=created_at.desc`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        allProfiles = await res.json();
        renderResellers();
        renderResPurchases();
      } catch (err) {
        container.innerHTML = `<div class="empty-msg">Gagal memuat profil: ${escapeHtml(err.message)}</div>`;
      }
    }

    document.getElementById("searchResellerInput").addEventListener("input", renderResellers);
    document.getElementById("btnReloadResellers").addEventListener("click", () => {
      loadResellers();
      showToast("Daftar reseller diperbarui!");
    });

    window.adjustSaldo = async (userId, name, sign) => {
      const label = sign > 0 ? "Tambah" : "Kurangi";
      const raw = prompt(`${label} saldo untuk ${name} (Rp):`);
      if (raw === null) return;
      const amount = parseInt(raw.replace(/[^0-9]/g, ""), 10);
      if (!amount || amount <= 0) {
        showToast("Nominal tidak valid!");
        return;
      }
      const user = allProfiles.find(p => p.id === userId);
      if (!user) return;
      const currentSaldo = Number(user.saldo || 0);
      const nextSaldo = currentSaldo + (sign * amount);
      if (nextSaldo < 0) {
        showToast("Saldo tidak boleh minus!");
        return;
      }
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`, {
          method: "PATCH",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify({ saldo: nextSaldo }),
        });
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || `HTTP ${res.status}`);
        }
        await logAdminAction(
          sign > 0 ? "TOPUP_SALDO" : "KURANG_SALDO",
          "sistem",
          `${label} ${formatRp(amount)} -> ${name} (Saldo: ${formatRp(nextSaldo)})`
        );
        showToast(`Saldo ${name}: ${formatRp(nextSaldo)}`);
        await loadResellers();
      } catch (err) {
        showToast("Gagal ubah saldo: " + err.message);
      }
    };

    window.editResellerName = async (userId, oldName) => {
      const nextName = prompt("Ubah nama reseller:", oldName);
      if (nextName === null) return;
      const trimmed = nextName.trim();
      if (!trimmed) {
        showToast("Nama tidak boleh kosong!");
        return;
      }
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`, {
          method: "PATCH",
          body: JSON.stringify({ nama: trimmed }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        await logAdminAction("UBAH_NAMA_RESELLER", "sistem", `${oldName} -> ${trimmed}`);
        showToast("Nama reseller diperbarui!");
        await loadResellers();
      } catch (err) {
        showToast("Gagal ubah nama: " + err.message);
      }
    };

    // CREATE RESELLER ACCOUNT (SIGNUP TANPA PUTUS SESI ADMIN)
    document.getElementById("btnCreateReseller").addEventListener("click", async () => {
      const nama = document.getElementById("resCreateNama").value.trim();
      const email = document.getElementById("resCreateEmail").value.trim().toLowerCase();
      const password = document.getElementById("resCreatePass").value;
      const saldoAwal = Math.max(0, parseInt(document.getElementById("resCreateSaldo").value || "0", 10) || 0);

      if (!nama || !email || password.length < 6) {
        showToast("Isi nama, email, & password (min. 6 karakter)!");
        return;
      }

      const btn = document.getElementById("btnCreateReseller");
      btn.disabled = true;
      try {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.msg || data.error_description || `HTTP ${res.status}`);
        }
        const newUserId = (data.user && data.user.id) || data.id;
        if (newUserId) {
          await new Promise(r => setTimeout(r, 400));
          await authFetch(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(newUserId)}`, {
            method: "PATCH",
            body: JSON.stringify({ nama, saldo: saldoAwal, role: "reseller" }),
          });
        }
        document.getElementById("resCreateNama").value = "";
        document.getElementById("resCreateEmail").value = "";
        document.getElementById("resCreatePass").value = "";
        document.getElementById("resCreateSaldo").value = "";
        await logAdminAction("BUAT_RESELLER", "sistem", `Buat reseller ${nama} (${email}), saldo ${formatRp(saldoAwal)}`);
        showToast(`Akun reseller ${nama} dibuat!`);
        await loadResellers();
      } catch (err) {
        showToast("Gagal buat akun: " + err.message);
      } finally {
        btn.disabled = false;
      }
    });

    // TRANSFER SALDO (CEK PENERIMA + TRANSFER RPC)
    const tfCheckResultEl = document.getElementById("tfCheckResult");
    document.getElementById("btnCekPenerima").addEventListener("click", async () => {
      const email = document.getElementById("tfEmailInput").value.trim();
      if (!email) {
        showToast("Masukkan email tujuan dulu!");
        return;
      }
      tfCheckResultEl.className = "";
      tfCheckResultEl.classList.add("hidden");
      try {
        const res = await rpcCall("cek_penerima", { p_email: email });
        if (res && res.ok) {
          tfCheckResultEl.className = "check-box-ok";
          tfCheckResultEl.textContent = `Penerima ditemukan: ${res.nama} (${res.email})`;
        } else {
          tfCheckResultEl.className = "check-box-err";
          tfCheckResultEl.textContent = (res && res.error) || "Akun tidak ditemukan.";
        }
        tfCheckResultEl.classList.remove("hidden");
      } catch (err) {
        tfCheckResultEl.className = "check-box-err";
        tfCheckResultEl.textContent = "Error: " + err.message;
        tfCheckResultEl.classList.remove("hidden");
      }
    });

    document.getElementById("btnSubmitTransfer").addEventListener("click", async () => {
      const email = document.getElementById("tfEmailInput").value.trim();
      const nominal = parseInt(document.getElementById("tfNominalInput").value || "0", 10);
      const catatan = document.getElementById("tfCatatanInput").value.trim();

      if (!email || !nominal || nominal <= 0) {
        showToast("Isi email tujuan & nominal > 0!");
        return;
      }

      const btn = document.getElementById("btnSubmitTransfer");
      btn.disabled = true;
      try {
        const res = await rpcCall("transfer_saldo", {
          p_email_tujuan: email,
          p_nominal: nominal,
          p_catatan: catatan,
        });
        if (res && res.ok) {
          document.getElementById("tfNominalInput").value = "";
          document.getElementById("tfCatatanInput").value = "";
          tfCheckResultEl.classList.add("hidden");
          await logAdminAction("TRANSFER_SALDO", "sistem", `Kirim ${formatRp(nominal)} ke ${res.penerima}`);
          showToast(`Berhasil kirim ${formatRp(nominal)} ke ${res.penerima}!`);
          await loadResellers();
          await loadTransfers();
        } else {
          showToast((res && res.error) || "Transfer gagal!");
        }
      } catch (err) {
        showToast("Gagal transfer: " + err.message);
      } finally {
        btn.disabled = false;
      }
    });

    // RIWAYAT PEMBELIAN KEY RESELLER
    function renderResPurchases() {
      const container = document.getElementById("resPurchaseList");
      const q = document.getElementById("searchResPurchaseInput").value.trim().toLowerCase();
      const profileMap = new Map(allProfiles.map(p => [p.id, p]));
      const resellerIds = new Set(allProfiles.filter(p => p.role !== "admin").map(p => p.id));

      let purchases = allKeys.filter(k => k.created_by && resellerIds.has(k.created_by));
      if (currentPkgFilter !== "semua") {
        purchases = purchases.filter(k => String(k.type_kunci || "").toUpperCase() === currentPkgFilter);
      }
      if (q) {
        purchases = purchases.filter(k => {
          const p = profileMap.get(k.created_by) || {};
          return (
            String(k.Kode_kunci || "").toLowerCase().includes(q) ||
            String(p.nama || "").toLowerCase().includes(q) ||
            String(p.email || "").toLowerCase().includes(q)
          );
        });
      }

      if (purchases.length === 0) {
        container.innerHTML = `<div class="empty-msg">Belum ada riwayat pembelian key oleh reseller.</div>`;
        return;
      }

      container.innerHTML = purchases.map(k => {
        const p = profileMap.get(k.created_by) || {};
        const nama = p.nama || (p.email ? p.email.split("@")[0] : "Reseller");
        const tipe = String(k.type_kunci || "-");
        const harga = PACKAGE_PRICES[tipe.toUpperCase()] || 0;
        return `
          <div class="log-item">
            <div class="log-head">
              <span class="log-aksi key">${escapeHtml(k.Kode_kunci || "-")} • ${escapeHtml(tipe)}</span>
              <span class="log-time">${formatDate(k.created_at)}</span>
            </div>
            <div class="log-body">Reseller: <b>${escapeHtml(nama)}</b> (${escapeHtml(p.email || "-")})${harga ? ` • <span style="color:#4ade80;">-${formatRp(harga)}</span>` : ""}</div>
            <div class="log-device">Expired: ${formatDate(k.expired_at)}</div>
          </div>
        `;
      }).join("");
    }

    document.querySelectorAll("#resPurchaseFilters .filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#resPurchaseFilters .filter-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentPkgFilter = btn.dataset.pkg;
        renderResPurchases();
      });
    });

    document.getElementById("searchResPurchaseInput").addEventListener("input", renderResPurchases);
    document.getElementById("btnReloadResPurchases").addEventListener("click", async () => {
      await loadResellers();
      await loadKeys();
      showToast("Riwayat pembelian diperbarui!");
    });

    // RIWAYAT TRANSFER SALDO
    function renderTransfers() {
      const container = document.getElementById("resTransferList");
      if (!Array.isArray(allTransfers) || allTransfers.length === 0) {
        container.innerHTML = `<div class="empty-msg">Belum ada riwayat transfer saldo.</div>`;
        return;
      }
      container.innerHTML = allTransfers.map(t => `
        <div class="log-item">
          <div class="log-head">
            <span class="log-aksi login">${formatRp(t.nominal)}</span>
            <span class="log-time">${formatDate(t.created_at)}</span>
          </div>
          <div class="log-body">Dari: ${escapeHtml(t.pengirim_email || "-")}\nKe: ${escapeHtml(t.penerima_email || "-")}${t.catatan ? `\nCatatan: ${escapeHtml(t.catatan)}` : ""}</div>
        </div>
      `).join("");
    }

    async function loadTransfers() {
      const container = document.getElementById("resTransferList");
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/riwayat_transfer?select=*&order=created_at.desc&limit=50`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        allTransfers = await res.json();
        renderTransfers();
      } catch (err) {
        container.innerHTML = `<div class="empty-msg">Gagal memuat transfer: ${escapeHtml(err.message)}</div>`;
      }
    }

    document.getElementById("btnReloadTransfers").addEventListener("click", () => {
      loadTransfers();
      showToast("Riwayat transfer diperbarui!");
    });

    // CHANGE PASSWORD (SUPABASE AUTH)
    const btnChangePassEl = document.getElementById("btnChangePass");
    btnChangePassEl.addEventListener("click", async () => {
      const newP = document.getElementById("newPassInput").value.trim();
      if (newP.length < 6) {
        showToast("Password baru minimal 6 karakter!");
        return;
      }

      btnChangePassEl.disabled = true;
      try {
        const res = await authFetch(`${SUPABASE_URL}/auth/v1/user`, {
          method: "PUT",
          body: JSON.stringify({ password: newP }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.msg || data.error_description || `HTTP ${res.status}`);
        }
        document.getElementById("newPassInput").value = "";
        await logAdminAction("GANTI_PASS", "login", "Password akun Supabase Auth diperbarui");
        loadLogs();
        showToast("Password admin berhasil diganti!");
      } catch (err) {
        showToast("Gagal ganti password: " + err.message);
      } finally {
        btnChangePassEl.disabled = false;
      }
    });

    // SETTINGS STATE
    const toggleAndroidEl = document.getElementById("toggleAndroid");
    const toggleIosEl = document.getElementById("toggleIos");
    const androidStatusTextEl = document.getElementById("androidStatusText");
    const iosStatusTextEl = document.getElementById("iosStatusText");
    const statMaintEl = document.getElementById("statMaint");

    let settingsState = {
      android_maintenance: false,
      ios_maintenance: false,
      theme_color: DEFAULT_THEME_COLOR,
      brand_name: "INFO A1",
      brand_logo_text: "A1",
      brand_logo_url: "",
      android_icon_url: "",
      android_name: "CEB - CBT Exam Browser",
      android_bio: "Platform aktif: Android (CEB)",
      android_url: "",
      ios_icon_url: "",
      ios_name: "SEB - Safe Exam Browser",
      ios_bio: "Platform aktif: iOS / iPhone (.seb)",
      ios_url: "",
      web2_icon_url: "",
      web2_name: "CEB - CBT Exam Browser",
      web2_bio: "Platform aktif: Android (CEB)",
      web2_url: "",
      wa_url: "",
      notifications: [],
    };

    function renderThumb(el, url, fallback) {
      if (url) {
        el.innerHTML = `<img src="${url}" alt="preview" />`;
      } else {
        el.textContent = fallback;
      }
    }

    function renderSettingsUI() {
      toggleAndroidEl.classList.toggle("on", !!settingsState.android_maintenance);
      androidStatusTextEl.textContent = settingsState.android_maintenance
        ? "ON — Dikunci (Maintenance)"
        : "Normal (terbuka untuk user)";

      toggleIosEl.classList.toggle("on", !!settingsState.ios_maintenance);
      iosStatusTextEl.textContent = settingsState.ios_maintenance
        ? "ON — Dikunci (Maintenance)"
        : "Normal (terbuka untuk user)";

      const count = (settingsState.android_maintenance ? 1 : 0) + (settingsState.ios_maintenance ? 1 : 0);
      statMaintEl.textContent = `${count}/2`;

      applyThemeColor(settingsState.theme_color || DEFAULT_THEME_COLOR);

      const bText = settingsState.brand_logo_text || "A1";
      const bName = settingsState.brand_name || "INFO A1";
      const bUrl = settingsState.brand_logo_url || "";
      renderThumb(document.getElementById("topBrandLogo"), bUrl, bText);
      renderThumb(document.getElementById("loginBrandLogo"), bUrl, bText);
      renderThumb(document.getElementById("brandThumb"), bUrl, bText);
      document.getElementById("topBrandName").textContent = bName;
      document.getElementById("loginBrandName").textContent = bName;

      document.getElementById("brandLogoUrlInput").value = bUrl;
      document.getElementById("brandLogoTextInput").value = bText;
      document.getElementById("brandNameInput").value = bName;

      renderThumb(document.getElementById("androidThumb"), settingsState.android_icon_url || "", "CEB");
      document.getElementById("androidIconUrlInput").value = settingsState.android_icon_url || "";
      document.getElementById("androidNameInput").value = settingsState.android_name || "CEB - CBT Exam Browser";
      document.getElementById("androidBioInput").value = settingsState.android_bio || "Platform aktif: Android (CEB)";
      document.getElementById("androidUrlInput").value = settingsState.android_url || "";

      renderThumb(document.getElementById("iosThumb"), settingsState.ios_icon_url || "", "SEB");
      document.getElementById("iosIconUrlInput").value = settingsState.ios_icon_url || "";
      document.getElementById("iosNameInput").value = settingsState.ios_name || "SEB - Safe Exam Browser";
      document.getElementById("iosBioInput").value = settingsState.ios_bio || "Platform aktif: iOS / iPhone (.seb)";
      document.getElementById("iosUrlInput").value = settingsState.ios_url || "";

      renderThumb(document.getElementById("web2Thumb"), settingsState.web2_icon_url || "", "CEB");
      document.getElementById("web2IconUrlInput").value = settingsState.web2_icon_url || "";
      document.getElementById("web2NameInput").value = settingsState.web2_name || "CEB - CBT Exam Browser";
      document.getElementById("web2BioInput").value = settingsState.web2_bio || "Platform aktif: Android (CEB)";
      document.getElementById("web2UrlInput").value = settingsState.web2_url || "";
      document.getElementById("waUrlInput").value = settingsState.wa_url || settingsState.saluran_wa || settingsState.whatsapp_url || "";

      renderAdminNotifs();
    }

    function renderAdminNotifs() {
      const list = Array.isArray(settingsState.notifications) ? settingsState.notifications : [];
      const container = document.getElementById("adminNotifList");
      if (list.length === 0) {
        container.innerHTML = `<div class="empty-msg">Belum ada notifikasi.</div>`;
        return;
      }
      container.innerHTML = list.map((n, idx) => `
        <div class="notif-item">
          <div class="notif-head">
            <span class="notif-title">${escapeHtml(n.title || "INFO")}</span>
            <span class="notif-time">${escapeHtml(n.time || "")}</span>
          </div>
          <div class="notif-body">${escapeHtml(n.message || "")}</div>
          <div style="margin-top:6px;text-align:right;">
            <button type="button" class="btn-sm danger" onclick="deleteNotif(${idx})" style="padding:4px 8px;font-size:8px;">HAPUS</button>
          </div>
        </div>
      `).join("");
    }

    async function loadSettings() {
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/pengaturan_sistem?id=eq.1&select=*`);
        if (!res.ok) throw new Error("Gagal memuat pengaturan_sistem");
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          settingsState = { ...settingsState, ...rows[0] };
          if (!Array.isArray(settingsState.notifications)) settingsState.notifications = [];
          renderSettingsUI();
        }
      } catch (err) {
        showToast("Gagal muat pengaturan: " + err.message);
      }
    }

    async function patchSettings(payload, okMsg, logAksi, logDetail) {
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/pengaturan_sistem?id=eq.1`, {
          method: "PATCH",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const msg = await res.text();
          throw new Error(msg || "HTTP " + res.status);
        }
        settingsState = { ...settingsState, ...payload };
        renderSettingsUI();
        if (logAksi) await logAdminAction(logAksi, "sistem", logDetail || okMsg);
        if (okMsg) showToast(okMsg);
      } catch (err) {
        showToast("Gagal simpan: " + err.message);
      }
    }

    // MAINTENANCE TOGGLES
    toggleAndroidEl.addEventListener("click", () => {
      const next = !settingsState.android_maintenance;
      patchSettings(
        { android_maintenance: next },
        `Android: ${next ? "MAINTENANCE" : "NORMAL"}`,
        "TOGGLE_MAINT",
        `Android (CEB) -> ${next ? "ON (Maintenance)" : "OFF (Normal)"}`
      );
    });

    toggleIosEl.addEventListener("click", () => {
      const next = !settingsState.ios_maintenance;
      patchSettings(
        { ios_maintenance: next },
        `iOS: ${next ? "MAINTENANCE" : "NORMAL"}`,
        "TOGGLE_MAINT",
        `iOS (SEB) -> ${next ? "ON (Maintenance)" : "OFF (Normal)"}`
      );
    });

    // NOTIFICATIONS
    document.getElementById("btnSendNotif").addEventListener("click", () => {
      const title = document.getElementById("notifTitleInput").value.trim() || "INFO A1";
      const message = document.getElementById("notifBodyInput").value.trim();
      if (!message) {
        showToast("Isi pesan notifikasi dulu!");
        return;
      }
      const list = Array.isArray(settingsState.notifications) ? [...settingsState.notifications] : [];
      const time = new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
      list.unshift({ id: String(Date.now()), title, message, time });
      patchSettings(
        { notifications: list },
        "Notifikasi terkirim!",
        "KIRIM_NOTIF",
        `Judul: ${title}`
      );
      document.getElementById("notifTitleInput").value = "";
      document.getElementById("notifBodyInput").value = "";
    });

    document.getElementById("btnClearNotif").addEventListener("click", () => {
      if (!confirm("Hapus semua notifikasi?")) return;
      patchSettings(
        { notifications: [] },
        "Semua notifikasi dihapus!",
        "HAPUS_SEMUA_NOTIF",
        "Semua notifikasi user dihapus"
      );
    });

    window.deleteNotif = (idx) => {
      const list = Array.isArray(settingsState.notifications) ? [...settingsState.notifications] : [];
      const removed = list[idx];
      list.splice(idx, 1);
      patchSettings(
        { notifications: list },
        "Notifikasi dihapus!",
        "HAPUS_NOTIF",
        `Hapus notif: ${removed ? removed.title || "-" : "-"}`
      );
    };

    // THEME COLOR
    document.getElementById("themeColorPicker").addEventListener("input", (e) => {
      applyThemeColor(e.target.value);
    });

    document.getElementById("themeColorHex").addEventListener("input", (e) => {
      const v = e.target.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(v)) applyThemeColor(v);
    });

    document.querySelectorAll(".swatch").forEach(btn => {
      btn.addEventListener("click", () => applyThemeColor(btn.dataset.color));
    });

    document.getElementById("btnSaveThemeColor").addEventListener("click", () => {
      const hex = document.getElementById("themeColorHex").value.trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
        showToast("Kode HEX tidak valid (contoh: #a855f7)");
        return;
      }
      patchSettings({ theme_color: hex }, "Warna tema disimpan!", "UBAH_TEMA", `Warna tema -> ${hex}`);
    });

    document.getElementById("btnResetThemeColor").addEventListener("click", () => {
      applyThemeColor(DEFAULT_THEME_COLOR);
      patchSettings({ theme_color: DEFAULT_THEME_COLOR }, "Warna tema direset!", "UBAH_TEMA", `Reset warna -> ${DEFAULT_THEME_COLOR}`);
    });

    // FILE UPLOAD HELPER (read as data URL)
    function bindFileUpload(fileInputId, urlInputId, thumbId, fallback) {
      document.getElementById(fileInputId).addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          document.getElementById(urlInputId).value = reader.result;
          renderThumb(document.getElementById(thumbId), reader.result, fallback);
          showToast("Foto dimuat! Klik Simpan.");
        };
        reader.readAsDataURL(file);
      });
      document.getElementById(urlInputId).addEventListener("input", (e) => {
        renderThumb(document.getElementById(thumbId), e.target.value.trim(), fallback);
      });
    }

    bindFileUpload("brandFileInput", "brandLogoUrlInput", "brandThumb", "A1");
    bindFileUpload("androidFileInput", "androidIconUrlInput", "androidThumb", "CEB");
    bindFileUpload("iosFileInput", "iosIconUrlInput", "iosThumb", "SEB");
    bindFileUpload("web2FileInput", "web2IconUrlInput", "web2Thumb", "CEB");

    document.getElementById("btnResetBrandLogo").addEventListener("click", () => {
      document.getElementById("brandLogoUrlInput").value = "";
      renderThumb(document.getElementById("brandThumb"), "", document.getElementById("brandLogoTextInput").value || "A1");
    });
    document.getElementById("btnResetAndroidIcon").addEventListener("click", () => {
      document.getElementById("androidIconUrlInput").value = "";
      renderThumb(document.getElementById("androidThumb"), "", "CEB");
    });
    document.getElementById("btnResetIosIcon").addEventListener("click", () => {
      document.getElementById("iosIconUrlInput").value = "";
      renderThumb(document.getElementById("iosThumb"), "", "SEB");
    });
    document.getElementById("btnResetWeb2Icon").addEventListener("click", () => {
      document.getElementById("web2IconUrlInput").value = "";
      renderThumb(document.getElementById("web2Thumb"), "", "CEB");
    });

    document.getElementById("btnSaveBrand").addEventListener("click", () => {
      const name = document.getElementById("brandNameInput").value.trim() || "INFO A1";
      patchSettings({
        brand_logo_url: document.getElementById("brandLogoUrlInput").value.trim() || null,
        brand_logo_text: document.getElementById("brandLogoTextInput").value.trim() || "A1",
        brand_name: name,
      }, "Brand disimpan!", "UBAH_BRAND", `Simpan brand: ${name}`);
    });

    document.getElementById("btnSaveAndroid").addEventListener("click", () => {
      const name = document.getElementById("androidNameInput").value.trim() || "CEB - CBT Exam Browser";
      patchSettings({
        android_icon_url: document.getElementById("androidIconUrlInput").value.trim() || null,
        android_name: name,
        android_bio: document.getElementById("androidBioInput").value.trim() || "Platform aktif: Android (CEB)",
        android_url: document.getElementById("androidUrlInput").value.trim() || null,
      }, "Pengaturan Android disimpan!", "UBAH_ANDROID", `Simpan Android: ${name}`);
    });

    document.getElementById("btnSaveIos").addEventListener("click", () => {
      const name = document.getElementById("iosNameInput").value.trim() || "SEB - Safe Exam Browser";
      patchSettings({
        ios_icon_url: document.getElementById("iosIconUrlInput").value.trim() || null,
        ios_name: name,
        ios_bio: document.getElementById("iosBioInput").value.trim() || "Platform aktif: iOS / iPhone (.seb)",
        ios_url: document.getElementById("iosUrlInput").value.trim() || null,
      }, "Pengaturan iOS disimpan!", "UBAH_IOS", `Simpan iOS: ${name}`);
    });

    document.getElementById("btnSaveWeb2").addEventListener("click", () => {
      const name = document.getElementById("web2NameInput").value.trim() || "CEB - CBT Exam Browser";
      patchSettings({
        web2_icon_url: document.getElementById("web2IconUrlInput").value.trim() || null,
        web2_name: name,
        web2_bio: document.getElementById("web2BioInput").value.trim() || "Platform aktif: Android (CEB)",
        web2_url: document.getElementById("web2UrlInput").value.trim() || null,
      }, "Pengaturan Web 2 disimpan!", "UBAH_WEB2", `Simpan Web 2: ${name}`);
    });

    document.getElementById("btnSaveWaUrl").addEventListener("click", () => {
      const waUrl = document.getElementById("waUrlInput").value.trim();
      patchSettings(
        { wa_url: waUrl || null },
        "URL Saluran WA disimpan!",
        "UBAH_WA",
        waUrl ? `Update URL WA: ${waUrl}` : "Kosongkan URL WA"
      );
    });

    // CREATE KEY
    let selectedHours = 24;
    let selectedLabel = "1 HARI";
    document.querySelectorAll("#durationChips .chip").forEach(chip => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#durationChips .chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        selectedHours = parseInt(chip.dataset.hours, 10);
        selectedLabel = chip.dataset.label;
      });
    });

    document.getElementById("btnRandomKey").addEventListener("click", () => {
      const rand = Math.floor(10000000 + Math.random() * 90000000);
      document.getElementById("newKeyInput").value = String(rand);
    });

    document.getElementById("btnCreateKey").addEventListener("click", async () => {
      const code = document.getElementById("newKeyInput").value.trim();
      if (!code) {
        showToast("Isi atau acak kode key dulu!");
        return;
      }
      const expireIso = new Date(Date.now() + selectedHours * 60 * 60 * 1000).toISOString();
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/kunci_akses`, {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify({
            Kode_kunci: code,
            type_kunci: selectedLabel,
            expired_at: expireIso,
            aktif: true,
            device_id: null,
          }),
        });
        if (!res.ok) {
          const msg = await res.text();
          throw new Error(msg || res.status);
        }
        document.getElementById("newKeyInput").value = "";
        await logAdminAction("BUAT_KEY", "key", `Buat key ${code} (${selectedLabel})`);
        showToast(`Key ${code} dibuat (${selectedLabel})!`);
        loadKeys();
      } catch (err) {
        showToast("Gagal buat key: " + err.message);
      }
    });

    // KEY LIST & BULK SELECT
    let allKeys = [];
    let selectedKeys = new Set();
    const keyListContainerEl = document.getElementById("keyListContainer");
    const keyCountEl = document.getElementById("keyCount");
    const searchKeyInputEl = document.getElementById("searchKeyInput");
    const btnBulkDeleteEl = document.getElementById("btnBulkDelete");
    const bulkConfirmBarEl = document.getElementById("bulkConfirmBar");
    const bulkConfirmTextEl = document.getElementById("bulkConfirmText");

    function updateBulkUI() {
      const count = selectedKeys.size;
      btnBulkDeleteEl.textContent = `HAPUS TERPILIH (${count})`;
      btnBulkDeleteEl.disabled = count === 0;
      if (count === 0) bulkConfirmBarEl.classList.add("hidden");
    }

    function renderKeys() {
      const q = searchKeyInputEl.value.trim().toLowerCase();
      const filtered = allKeys.filter(row =>
        String(row.Kode_kunci || "").toLowerCase().includes(q)
      );
      keyCountEl.textContent = String(filtered.length);
      document.getElementById("statTotal").textContent = String(allKeys.length);
      document.getElementById("statActive").textContent = String(allKeys.filter(r => r.aktif === true).length);

      updateResellerStats();

      if (filtered.length === 0) {
        keyListContainerEl.innerHTML = `<div class="empty-msg">Tidak ada key ditemukan.</div>`;
        updateBulkUI();
        return;
      }

      keyListContainerEl.innerHTML = filtered.map(row => {
        const code = String(row.Kode_kunci || "");
        const isAktif = row.aktif === true;
        const dev = row.device_id ? `Terikat (1/1)` : `Kosong (0/1)`;
        const safeKey = code.replace(/'/g, "\\'");
        const checked = selectedKeys.has(code) ? "checked" : "";
        return `
          <div class="key-item">
            <div class="key-top">
              <div class="key-left">
                <input type="checkbox" ${checked} onchange="toggleSelectKey('${safeKey}', this.checked)" />
                <span class="key-code">${escapeHtml(code)}</span>
              </div>
              <span class="badge ${isAktif ? "active" : "off"}">${isAktif ? "ACTIVE" : "OFF"}</span>
            </div>
            <div class="key-meta">
              Tipe: ${escapeHtml(row.type_kunci || "-")} • Device: ${dev}<br>
              Expired: ${formatDate(row.expired_at)}
            </div>
            <div class="key-actions">
              <button type="button" class="btn-sm" onclick="copyKey('${safeKey}')">SALIN</button>
              <button type="button" class="btn-sm" onclick="resetDevice('${safeKey}')">RESET</button>
              <button type="button" class="btn-sm" onclick="toggleAktif('${safeKey}', ${!isAktif})">${isAktif ? "MATIKAN" : "AKTIFKAN"}</button>
              <button type="button" class="btn-sm danger" onclick="deleteKey('${safeKey}')">HAPUS</button>
            </div>
          </div>
        `;
      }).join("");
      updateBulkUI();
    }

    async function loadKeys() {
      keyListContainerEl.innerHTML = `<div class="empty-msg">Memuat data...</div>`;
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/kunci_akses?select=*&order=created_at.desc`);
        if (!res.ok) throw new Error("HTTP " + res.status);
        allKeys = await res.json();
        const validSet = new Set(allKeys.map(r => String(r.Kode_kunci || "")));
        selectedKeys = new Set([...selectedKeys].filter(k => validSet.has(k)));
        renderKeys();
        renderResPurchases();
      } catch (err) {
        keyListContainerEl.innerHTML = `<div class="empty-msg">Gagal memuat: ${escapeHtml(err.message)}</div>`;
      }
    }

    searchKeyInputEl.addEventListener("input", renderKeys);
    document.getElementById("btnReloadKeys").addEventListener("click", () => {
      loadSettings();
      loadKeys();
      showToast("Data diperbarui!");
    });

    window.toggleSelectKey = (code, isChecked) => {
      if (isChecked) selectedKeys.add(code);
      else selectedKeys.delete(code);
      updateBulkUI();
    };

    document.getElementById("btnSelectAll").addEventListener("click", () => {
      const q = searchKeyInputEl.value.trim().toLowerCase();
      const filtered = allKeys.filter(row => String(row.Kode_kunci || "").toLowerCase().includes(q));
      const allSelected = filtered.length > 0 && filtered.every(r => selectedKeys.has(String(r.Kode_kunci || "")));
      if (allSelected) {
        filtered.forEach(r => selectedKeys.delete(String(r.Kode_kunci || "")));
      } else {
        filtered.forEach(r => selectedKeys.add(String(r.Kode_kunci || "")));
      }
      renderKeys();
    });

    btnBulkDeleteEl.addEventListener("click", () => {
      if (selectedKeys.size === 0) return;
      bulkConfirmTextEl.textContent = `Hapus ${selectedKeys.size} key terpilih?`;
      bulkConfirmBarEl.classList.remove("hidden");
    });

    document.getElementById("btnCancelBulkDelete").addEventListener("click", () => {
      bulkConfirmBarEl.classList.add("hidden");
    });

    document.getElementById("btnConfirmBulkDelete").addEventListener("click", async () => {
      const codes = [...new Set([...selectedKeys].map(c => String(c).trim()).filter(Boolean))];
      if (codes.length === 0) return;

      const btnConfirm = document.getElementById("btnConfirmBulkDelete");
      const btnCancel = document.getElementById("btnCancelBulkDelete");
      btnConfirm.disabled = true;
      btnCancel.disabled = true;

      const CHUNK_SIZE = 25;
      let deletedCount = 0;

      try {
        for (let i = 0; i < codes.length; i += CHUNK_SIZE) {
          const chunk = codes.slice(i, i + CHUNK_SIZE);
          const orFilter = chunk
            .map(c => `Kode_kunci.eq.${encodeURIComponent(c)}`)
            .join(",");

          const res = await authFetch(
            `${SUPABASE_URL}/rest/v1/kunci_akses?or=(${orFilter})`,
            {
              method: "DELETE",
              headers: { Prefer: "return=minimal" },
            }
          );

          if (!res.ok) {
            const errText = await res.text();
            throw new Error(errText || `HTTP ${res.status}`);
          }
          deletedCount += chunk.length;
        }

        selectedKeys.clear();
        bulkConfirmBarEl.classList.add("hidden");
        await logAdminAction("HAPUS_MASSAL", "key", `Hapus ${deletedCount} key terpilih`);
        showToast(`${deletedCount} key dihapus!`);
        await loadKeys();
      } catch (err) {
        showToast(`Gagal hapus massal (${deletedCount}/${codes.length}): ${err.message}`);
        await loadKeys();
      } finally {
        btnConfirm.disabled = false;
        btnCancel.disabled = false;
      }
    });

    window.copyKey = (code) => {
      navigator.clipboard.writeText(code).then(() => showToast("Key disalin!"));
    };

    window.resetDevice = async (code) => {
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/kunci_akses?Kode_kunci=eq.${encodeURIComponent(code)}`, {
          method: "PATCH",
          body: JSON.stringify({ device_id: null }),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        await logAdminAction("RESET_DEVICE", "key", `Reset device_id key ${code}`);
        showToast(`Device ${code} direset!`);
        loadKeys();
      } catch (err) {
        showToast("Gagal reset: " + err.message);
      }
    };

    window.toggleAktif = async (code, nextState) => {
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/kunci_akses?Kode_kunci=eq.${encodeURIComponent(code)}`, {
          method: "PATCH",
          body: JSON.stringify({ aktif: nextState }),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        await logAdminAction("TOGGLE_KEY", "key", `Key ${code} -> ${nextState ? "ACTIVE" : "OFF"}`);
        showToast(`Key ${code} ${nextState ? "diaktifkan" : "dimatikan"}!`);
        loadKeys();
      } catch (err) {
        showToast("Gagal ubah status: " + err.message);
      }
    };

    window.deleteKey = async (code) => {
      if (!confirm(`Hapus key ${code}?`)) return;
      try {
        const res = await authFetch(`${SUPABASE_URL}/rest/v1/kunci_akses?Kode_kunci=eq.${encodeURIComponent(code)}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        selectedKeys.delete(code);
        await logAdminAction("HAPUS_KEY", "key", `Hapus key ${code}`);
        showToast(`Key ${code} dihapus!`);
        loadKeys();
      } catch (err) {
        showToast("Gagal hapus: " + err.message);
      }
    };
  </script>
</body>
</html>
