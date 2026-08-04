/* SmartShield Complete 24-Screen UI Component Renderer System */

import { state } from './state.js';
import { Icons } from './icons.js';

export const Screens = {

  // 1. Splash Screen
  splash: () => `
    <div class="splash-screen-container animate-fade-in" onclick="window.app.setScreen('login')">
      <div class="splash-logo-card">
        <div class="splash-logo-inner">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
      </div>
      <h1 class="splash-title">SmartShield</h1>
      <p class="splash-subtitle">Offline Safety. Always Connected.</p>

      <div class="splash-badge">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        BLE · LoRa Mesh · GPS · AES-256
      </div>

      <div class="splash-progress-wrapper">
        <div class="splash-progress-track">
          <div class="splash-progress-fill" id="splashFillBar"></div>
        </div>
      </div>

      <button class="splash-skip-btn" onclick="event.stopPropagation(); window.app.setScreen('login')">
        Skip
      </button>
    </div>
  `,

  // 2. Registration Screen
  register: () => `
    <div class="animate-fade-in" style="padding: 16px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="font-size: 22px; font-weight: 700; color: var(--md-sys-color-on-surface);">Create Shield ID</h2>
        <p class="card-subtitle">Setup your offline rescue profile</p>
      </div>

      <div class="md-card">
        <div class="md-input-group">
          <label class="md-label">Full Name</label>
          <input type="text" class="md-input" value="${state.user.name}" placeholder="Enter full name">
        </div>
        <div class="md-input-group">
          <label class="md-label">Phone Number</label>
          <input type="tel" class="md-input" value="${state.user.phone}" placeholder="Enter phone number">
        </div>
        <div class="md-input-group">
          <label class="md-label">Emergency Contact</label>
          <input type="tel" class="md-input" value="${state.user.emergencyContact}" placeholder="Enter emergency contact">
        </div>
        <div class="md-input-group">
          <label class="md-label">Passcode PIN</label>
          <input type="password" class="md-input" value="123456" placeholder="Create 6-digit PIN">
        </div>
        <div class="md-input-group">
          <label class="md-label">Confirm PIN</label>
          <input type="password" class="md-input" value="123456" placeholder="Confirm 6-digit PIN">
        </div>

        <button class="md-btn" onclick="window.app.setScreen('ble-pairing')" style="width: 100%; margin-top: 10px;">
          Register & Pair Hardware
        </button>

        <div style="text-align: center; margin-top: 14px;">
          <a href="#" onclick="window.app.setScreen('login'); return false;" style="font-size: 13px; color: var(--md-sys-color-primary); text-decoration: none; font-weight: 600;">Already registered? Login here</a>
        </div>
      </div>
    </div>
  `,

  // 3. Login Screen
  login: () => `
    <div class="login-screen-container animate-fade-in">
      <div class="login-header-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      </div>

      <h2 class="login-title">Welcome back</h2>
      <p class="login-subtitle">Unlock your SmartShield device. Works fully offline.</p>

      <form onsubmit="event.preventDefault(); window.app.setScreen('ble-pairing');" class="login-form">
        <div class="login-field-group">
          <label class="login-field-label">Mobile number</label>
          <div class="login-input-wrapper">
            <svg class="login-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <input type="tel" class="login-input" value="+91 98765 43210" placeholder="+91 98765 43210" required>
          </div>
        </div>

        <div class="login-field-group">
          <label class="login-field-label">Password / PIN</label>
          <div class="login-input-wrapper">
            <svg class="login-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input type="password" class="login-input" value="••••••" placeholder="••••••" required>
          </div>
        </div>

        <div class="login-forgot-link-wrapper">
          <a href="#" onclick="alert('PIN Reset code sent via offline LoRa Mesh'); return false;" class="login-forgot-link">Forgot PIN?</a>
        </div>

        <button type="submit" class="login-primary-btn">
          Login
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </form>

      <div class="login-or-divider">
        <span>OR UNLOCK WITH</span>
      </div>

      <div class="login-biometrics-grid">
        <button class="biometric-btn" onclick="window.app.setScreen('ble-pairing')">
          <div class="biometric-icon-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M12 12c0-3 2.5-5.5 5.5-5.5S23 9 23 12c0 4-3 8-7 10"/><path d="M12 12c0-2-1.5-3.5-3.5-3.5S5 10 5 12c0 2.5 1.5 5.5 4 7.5"/><path d="M12 12V2"/><path d="M12 12c-3 0-5.5 2.5-5.5 5.5"/></svg>
          </div>
          <span>Fingerprint</span>
        </button>

        <button class="biometric-btn" onclick="window.app.setScreen('ble-pairing')">
          <div class="biometric-icon-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M10 16s1.5 1.5 4 0"/><rect x="3" y="3" width="18" height="18" rx="6"/></svg>
          </div>
          <span>Face Unlock</span>
        </button>
      </div>

      <div class="login-footer">
        <span>New to SmartShield? </span>
        <a href="#" onclick="window.app.setScreen('register'); return false;" class="login-create-account-link">Create account</a>
      </div>
    </div>
  `,

  // 4. BLE Pairing Screen
  'ble-pairing': () => `
    <div class="ble-screen-container animate-fade-in">
      <!-- BLE Header -->
      <div class="ble-top-bar">
        <button class="ble-back-btn" onclick="window.app.setScreen('login')" title="Back to Login">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        </button>
        <div class="ble-top-title-group">
          <div class="ble-top-title">BLE Pairing</div>
          <div class="ble-top-subtitle">Bluetooth Low Energy</div>
        </div>
        <button class="ble-notif-btn" onclick="window.app.setScreen('notifications')" title="Notifications">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
      </div>

      <!-- Main Status Card -->
      <div class="ble-status-card">
        <div class="ble-status-info">
          <div class="ble-icon-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M6.5 6.5l11 11L12 23V1l5.5 5.5-11 11"/></svg>
          </div>
          <div>
            <div class="ble-status-title">Bluetooth ready</div>
            <div class="ble-status-sub">3 devices in range</div>
          </div>
        </div>
        <div class="ble-action-row">
          <button class="ble-scan-btn" onclick="window.app.refreshBLEScan()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            Scan devices
          </button>
          <button class="ble-qr-btn" onclick="window.app.openQRModal()" title="Scan QR Code Key">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </button>
        </div>
      </div>

      <!-- AVAILABLE DEVICES -->
      <div class="ble-section-header">AVAILABLE DEVICES</div>
      <div class="ble-device-list">

        <!-- Device 1 (PAIRED) -->
        <div class="ble-device-card">
          <div class="ble-device-main">
            <div class="ble-device-chip-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>
            </div>
            <div class="ble-device-details">
              <div class="ble-device-name-row">
                <span class="ble-device-name">ESP32-SmartShield-01</span>
                <span class="ble-paired-badge">✓ PAIRED</span>
              </div>
              <div class="ble-device-mac">A4:CF:12:9B:4E:01</div>
              <div class="ble-device-telemetry">
                <span style="color: #10B981;">📶 -48 dBm</span>
                <span>🔋 88%</span>
                <span style="margin-left: auto;">96% link</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Device 2 -->
        <div class="ble-device-card">
          <div class="ble-device-main">
            <div class="ble-device-chip-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>
            </div>
            <div class="ble-device-details">
              <div class="ble-device-name-row">
                <span class="ble-device-name">ESP32-SmartShield-07</span>
                <button class="ble-connect-btn" onclick="alert('Connected to ESP32-SmartShield-07')">Connect</button>
              </div>
              <div class="ble-device-mac">A4:CF:12:9B:4E:07</div>
              <div class="ble-device-telemetry">
                <span style="color: #10B981;">📶 -66 dBm</span>
                <span>🔋 54%</span>
                <span style="margin-left: auto;">71% link</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Device 3 -->
        <div class="ble-device-card">
          <div class="ble-device-main">
            <div class="ble-device-chip-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>
            </div>
            <div class="ble-device-details">
              <div class="ble-device-name-row">
                <span class="ble-device-name">ESP32-Relay-Node-03</span>
                <button class="ble-connect-btn" onclick="alert('Connected to ESP32-Relay-Node-03')">Connect</button>
              </div>
              <div class="ble-device-mac">A4:CF:12:9B:5C:03</div>
              <div class="ble-device-telemetry">
                <span style="color: #F59E0B;">📶 -81 dBm</span>
                <span>🔋 37%</span>
                <span style="margin-left: auto;">44% link</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- CONNECTED DEVICE -->
      <div class="ble-section-header">CONNECTED DEVICE</div>
      <div class="ble-connected-card">
        <div class="ble-connected-grid">
          <div>
            <div class="ble-meta-label">DEVICE</div>
            <div class="ble-meta-val">ESP32-SmartShield-01</div>
          </div>
          <div>
            <div class="ble-meta-label">FIRMWARE</div>
            <div class="ble-meta-val">v2.4.1</div>
          </div>
          <div>
            <div class="ble-meta-label">LORA</div>
            <div class="ble-meta-val">868 MHz - Active</div>
          </div>
          <div>
            <div class="ble-meta-label">MESH NODES</div>
            <div class="ble-meta-val">4 reachable</div>
          </div>
        </div>
      </div>

      <!-- Auto reconnect -->
      <div class="ble-toggle-card">
        <div>
          <div class="ble-toggle-title">Auto reconnect</div>
          <div class="ble-toggle-sub">Re-pair the last device automatically</div>
        </div>
        <label class="custom-switch">
          <input type="checkbox" checked onclick="window.app.toggleAutoReconnect()">
          <span class="switch-slider"></span>
        </label>
      </div>

      <!-- Continue button -->
      <button class="ble-continue-btn" onclick="window.app.setScreen('dashboard')">
        Continue to dashboard
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </button>

    </div>
  `,

  // 5. Dashboard (Main Home Screen)
  dashboard: () => `
    <div class="animate-fade-in" style="padding-bottom: 20px;">
      
      <!-- Vibrant Connected Device Banner Card -->
      <div class="dash-header-card">
        <div class="dash-header-top">
          <div>
            <div class="dash-badge-label">CONNECTED DEVICE</div>
            <div class="dash-device-title">ESP32-SmartShield-01</div>
            <div class="dash-device-sub">3 mesh nodes · 1.2 km reach</div>
          </div>
          <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(255, 255, 255, 0.2); display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
        </div>

        <div class="dash-badge-pills">
          <span class="dash-pill">LoRa 868 MHz</span>
          <span class="dash-pill">AES-256</span>
          <span class="dash-pill">No Internet</span>
        </div>

        <div class="dash-battery-row">
          <span>Battery</span>
          <span>88%</span>
        </div>
        <div class="dash-battery-track">
          <div class="dash-battery-fill"></div>
        </div>
      </div>

      <!-- 6 Hardware Telemetry Pills Grid -->
      <div class="dash-telemetry-grid">
        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(16, 185, 129, 0.12); color: #10B981;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
          </div>
          <div>
            <div class="dash-tele-label">LORA</div>
            <div class="dash-tele-val" style="color: #10B981;">Active</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(0, 132, 255, 0.12); color: #0084FF;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.5 6.5l11 11L12 23V1l5.5 5.5-11 11"/></svg>
          </div>
          <div>
            <div class="dash-tele-label">BLE</div>
            <div class="dash-tele-val" style="color: #0084FF;">Connected</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(16, 185, 129, 0.12); color: #10B981;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div>
            <div class="dash-tele-label">GPS</div>
            <div class="dash-tele-val" style="color: #10B981;">3D Fix</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(16, 185, 129, 0.12); color: #10B981;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="11" x2="23" y2="13"/></svg>
          </div>
          <div>
            <div class="dash-tele-label">BATTERY</div>
            <div class="dash-tele-val" style="color: #10B981;">88%</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(245, 158, 11, 0.12); color: #F59E0B;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/></svg>
          </div>
          <div>
            <div class="dash-tele-label">INTERNET</div>
            <div class="dash-tele-val" style="color: #F59E0B;">Offline</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(0, 132, 255, 0.12); color: #0084FF;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <div>
            <div class="dash-tele-label">CRYPTO</div>
            <div class="dash-tele-val" style="color: #0084FF;">AES-256</div>
          </div>
        </div>
      </div>

      <!-- QUICK ACCESS Section -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span style="font-size: 11px; font-weight: 700; color: #64748B; letter-spacing: 1px;">QUICK ACCESS</span>
        <a href="#" onclick="window.app.setScreen('mesh-radar'); return false;" style="font-size: 12px; color: #0084FF; text-decoration: none; font-weight: 600;">Radar →</a>
      </div>

      <div class="dash-quick-grid">
        <div class="dash-quick-card" onclick="window.app.setScreen('mesh-radar')">
          <div class="dash-quick-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>
          </div>
          <div class="dash-quick-label">Mesh Radar</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('nearby-users')">
          <div class="dash-quick-icon" style="background: rgba(16, 185, 129, 0.12);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div class="dash-quick-label">Nearby Users</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('offline-map')">
          <div class="dash-quick-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/></svg>
          </div>
          <div class="dash-quick-label">Offline Map</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('personal-chat')">
          <div class="dash-quick-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div class="dash-quick-label">Personal Chat</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('group-chat')">
          <div class="dash-quick-icon" style="background: rgba(16, 185, 129, 0.12);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>
          </div>
          <div class="dash-quick-label">Group Chat</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('broadcast')">
          <div class="dash-quick-icon" style="background: rgba(245, 158, 11, 0.12);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          </div>
          <div class="dash-quick-label">Broadcast</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('emergency-sos')">
          <div class="dash-quick-icon" style="background: rgba(239, 68, 68, 0.15);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="dash-quick-label" style="color: #EF4444;">Emergency SOS</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('live-gps')">
          <div class="dash-quick-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </div>
          <div class="dash-quick-label">Live GPS</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('rescue-team')">
          <div class="dash-quick-icon" style="background: rgba(239, 68, 68, 0.12);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div class="dash-quick-label">Rescue Team</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('device-status')">
          <div class="dash-quick-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
          </div>
          <div class="dash-quick-label">Device Status</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('health-dashboard')">
          <div class="dash-quick-icon" style="background: rgba(16, 185, 129, 0.12);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <div class="dash-quick-label">Health</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('notifications')">
          <div class="dash-quick-icon" style="background: rgba(245, 158, 11, 0.12);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </div>
          <div class="dash-quick-label">Notifications</div>
        </div>

        <div class="dash-quick-card" onclick="window.app.setScreen('settings')">
          <div class="dash-quick-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </div>
          <div class="dash-quick-label">Settings</div>
        </div>
      </div>

      <!-- NEARBY NODES Section -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span style="font-size: 11px; font-weight: 700; color: #64748B; letter-spacing: 1px;">NEARBY NODES</span>
        <a href="#" onclick="window.app.setScreen('nearby-users'); return false;" style="font-size: 12px; color: #0084FF; text-decoration: none; font-weight: 600;">See all</a>
      </div>

      <div class="dash-node-card">
        <div class="dash-node-top">
          <span class="dash-node-name">Aarav Mehta</span>
          <span class="dash-node-badge">ONLINE</span>
        </div>
        <div class="dash-node-meta">48 m · -52 dBm · 1 hop</div>
        <div class="dash-node-line-track">
          <div class="dash-node-line-fill" style="width: 100%; background: #10B981;"></div>
        </div>
      </div>

      <div class="dash-node-card">
        <div class="dash-node-top">
          <span class="dash-node-name">Sara Iyer</span>
          <span class="dash-node-badge">ONLINE</span>
        </div>
        <div class="dash-node-meta">132 m · -68 dBm · 1 hop</div>
        <div class="dash-node-line-track">
          <div class="dash-node-line-fill" style="width: 75%; background: #10B981;"></div>
        </div>
      </div>

      <div class="dash-node-card">
        <div class="dash-node-top">
          <span class="dash-node-name">Rahul Nair</span>
          <span class="dash-node-badge">ONLINE</span>
        </div>
        <div class="dash-node-meta">310 m · -79 dBm · 2 hop</div>
        <div class="dash-node-line-track">
          <div class="dash-node-line-fill" style="width: 45%; background: #F59E0B;"></div>
        </div>
      </div>

      <!-- Emergency Red Banner -->
      <div onclick="window.app.setScreen('emergency-sos')" style="background: linear-gradient(90deg, #DC2626 0%, #EF4444 100%); border-radius: 20px; padding: 18px 20px; color: white; display: flex; justify-content: space-between; align-items: center; cursor: pointer; margin-top: 16px; box-shadow: 0 10px 25px rgba(239, 68, 68, 0.4); transition: transform 0.2s;">
        <div>
          <div style="font-size: 16px; font-weight: 800;">Emergency SOS</div>
          <div style="font-size: 12px; color: rgba(255,255,255,0.9); margin-top: 2px;">Alert every node within range</div>
        </div>
        <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </div>
      </div>

    </div>
  `,

  // 6. Mesh Radar Screen
  'mesh-radar': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Mesh Radar Sweeper</h2>
          <p class="card-subtitle">Scanning LoRa nodes in 1.5km radius</p>
        </div>
        <span class="status-pill connected">${state.nodes.length} Nodes Detected</span>
      </div>

      <div class="canvas-container" style="margin-bottom: 14px;">
        <canvas id="radarCanvas" class="radar-canvas"></canvas>
      </div>

      <h4 style="font-size: 14px; font-weight: 600; margin-bottom: 8px;">Active Node Blips</h4>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        ${state.nodes.map(node => `
          <div class="md-card interactive" onclick="window.app.setSelectedNodeById('${node.id}')" style="padding: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h4 style="font-size: 14px; font-weight: 700; color: var(--md-sys-color-on-surface);">${node.name}</h4>
                <p style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">Dist: ${node.distance} • Hop Count: ${node.hops}</p>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 12px; font-weight: 700; color: var(--md-sys-color-primary);">${node.rssi} dBm</div>
                <div style="font-size: 10px; color: var(--md-sys-color-success);">Batt: ${node.battery}%</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  // 7. Nearby Users Screen
  'nearby-users': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Nearby Peer Nodes</h2>
          <p class="card-subtitle">Connected via LoRa Mesh Network</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${state.nodes.map(node => `
          <div class="md-card glass">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 10px;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--md-sys-color-primary-container); color: var(--md-sys-color-on-primary-container); display: flex; justify-content: center; align-items: center; font-weight: 700; font-size: 16px;">
                ${node.name.charAt(0)}
              </div>
              <div style="flex: 1;">
                <h4 style="font-size: 15px; font-weight: 700;">${node.name}</h4>
                <p style="font-size: 12px; color: var(--md-sys-color-on-surface-variant);">${node.role} • ${node.id}</p>
              </div>
              <span class="status-pill connected">${node.status}</span>
            </div>

            <div class="grid-3" style="background: var(--md-sys-color-surface-variant); padding: 8px; border-radius: var(--radius-sm); text-align: center; margin-bottom: 10px; font-size: 11px;">
              <div><strong>Dist:</strong> ${node.distance}</div>
              <div><strong>Signal:</strong> ${node.rssi} dBm</div>
              <div><strong>Battery:</strong> ${node.battery}%</div>
            </div>

            <div class="grid-2">
              <button class="md-btn outline" onclick="window.app.setScreen('personal-chat')" style="padding: 8px; font-size: 12px;">
                ${Icons.chat('', 16)} Chat
              </button>
              <button class="md-btn" onclick="window.app.setScreen('offline-map')" style="padding: 8px; font-size: 12px;">
                ${Icons.location('', 16)} Navigate
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  // 8. Node Details Screen
  'node-details': () => {
    const node = state.selectedNodeForDetail || state.nodes[0];
    return `
      <div class="animate-fade-in">
        <div class="card-header">
          <button class="icon-btn" onclick="window.app.setScreen('mesh-radar')">${Icons.close('', 18)}</button>
          <h2 style="font-size: 18px; font-weight: 700;">Node Inspection</h2>
          <div></div>
        </div>

        <div class="md-card glass" style="margin-bottom: 14px;">
          <div style="text-align: center; padding: 12px 0;">
            <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--md-sys-color-primary-container); color: var(--md-sys-color-on-primary-container); display: flex; justify-content: center; align-items: center; font-size: 24px; font-weight: 800; margin: 0 auto 10px;">
              ${node.name.charAt(0)}
            </div>
            <h3 style="font-size: 20px; font-weight: 800;">${node.name}</h3>
            <p style="font-size: 12px; color: var(--md-sys-color-primary); font-weight: 600;">${node.role}</p>
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px; border-top: 1px solid var(--md-sys-color-outline-variant); padding-top: 14px;">
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="color: var(--md-sys-color-on-surface-variant);">Node ID:</span>
              <span style="font-family: var(--font-family-mono); font-weight: 700;">${node.id}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="color: var(--md-sys-color-on-surface-variant);">GPS Coordinates:</span>
              <span style="font-family: var(--font-family-mono);">${node.lat.toFixed(4)}, ${node.lng.toFixed(4)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="color: var(--md-sys-color-on-surface-variant);">Distance:</span>
              <span>${node.distance}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="color: var(--md-sys-color-on-surface-variant);">Mesh Hop Count:</span>
              <span>${node.hops} Hops</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="color: var(--md-sys-color-on-surface-variant);">LoRa RSSI:</span>
              <span style="color: var(--md-sys-color-success); font-weight: 700;">${node.rssi} dBm</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="color: var(--md-sys-color-on-surface-variant);">Battery Level:</span>
              <span style="color: var(--md-sys-color-primary); font-weight: 700;">${node.battery}%</span>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <button class="md-btn" onclick="window.app.setScreen('personal-chat')">
            ${Icons.chat('', 18)} Direct Chat
          </button>
          <button class="md-btn outline" onclick="window.app.setScreen('route-viz-screen')">
            ${Icons.route('', 18)} Trace Route
          </button>
        </div>
      </div>
    `;
  },

  // 9. Personal Chat Screen
  'personal-chat': () => `
    <div class="animate-fade-in" style="display: flex; flex-direction: column; height: 100%;">
      <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 10px; border-bottom: 1px solid var(--md-sys-color-outline-variant);">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 36px; height: 36px; border-radius: 50%; background: var(--md-sys-color-primary); color: white; display: flex; justify-content: center; align-items: center; font-weight: 700;">
            S
          </div>
          <div>
            <h3 style="font-size: 15px; font-weight: 700;">Dr. Sarah Jenkins</h3>
            <p style="font-size: 10px; color: var(--md-sys-color-success);">● Mesh Encrypted (AES-256)</p>
          </div>
        </div>
        <button class="icon-btn" onclick="window.app.setScreen('dashboard')">${Icons.close('', 18)}</button>
      </div>

      <div class="chat-messages" id="chatContainer">
        ${state.messages.personal.map(m => `
          <div class="chat-bubble ${m.type}">
            <div>${m.text}</div>
            <div class="chat-time">${m.time} • ${m.status === 'delivered' ? '✓✓' : '✓'}</div>
          </div>
        `).join('')}
      </div>

      <div style="display: flex; gap: 8px; align-items: center; padding-top: 10px;">
        <input type="text" id="chatInput" class="md-input" style="flex: 1;" placeholder="Type offline mesh message..." onkeypress="if(event.key==='Enter') window.app.sendChatMessage()">
        <button class="icon-btn" onclick="alert('Sharing location coordinates via mesh...')">${Icons.location('', 18)}</button>
        <button class="md-btn" onclick="window.app.sendChatMessage()" style="padding: 10px 14px;">
          ${Icons.send('', 18)}
        </button>
      </div>
    </div>
  `,

  // 10. Group Chat Screen
  'group-chat': () => `
    <div class="animate-fade-in" style="display: flex; flex-direction: column; height: 100%;">
      <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 10px; border-bottom: 1px solid var(--md-sys-color-outline-variant);">
        <div>
          <h3 style="font-size: 15px; font-weight: 700;">Rescuers & Survivors Group</h3>
          <p style="font-size: 10px; color: var(--md-sys-color-primary);">5 Active Mesh Members</p>
        </div>
        <span class="status-pill connected">All-Mesh</span>
      </div>

      <div class="chat-messages">
        ${state.messages.group.map(m => `
          <div class="chat-bubble received">
            <strong style="font-size: 11px; color: var(--md-sys-color-primary); display: block; margin-bottom: 2px;">${m.sender}</strong>
            <div>${m.text}</div>
            <div class="chat-time">${m.time}</div>
          </div>
        `).join('')}
      </div>

      <div style="display: flex; gap: 8px; align-items: center; padding-top: 10px;">
        <input type="text" class="md-input" style="flex: 1;" placeholder="Send group broadcast message...">
        <button class="md-btn" onclick="alert('Group message broadcasted!')" style="padding: 10px 14px;">
          ${Icons.send('', 18)}
        </button>
      </div>
    </div>
  `,

  // 11. Broadcast Screen
  broadcast: () => `
    <div class="animate-fade-in" style="padding-bottom: 20px;">

      <!-- Top Summary Pill Card -->
      <div class="settings-card" style="align-items: center; text-align: center; padding: 12px; margin-bottom: 16px;">
        <div style="font-size: 13px; font-weight: 600; color: #F59E0B; display: flex; align-items: center; gap: 8px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          3 nodes online · up to 3 hops
        </div>
      </div>

      <!-- MESSAGE Section -->
      <div class="settings-section-header">MESSAGE</div>
      <div class="settings-card">
        <textarea id="broadcastTextarea" maxlength="180" class="login-input" style="border-radius: 16px; padding: 14px; min-height: 110px; resize: none; font-family: inherit;" placeholder="Describe the situation in short, clear words..." oninput="document.getElementById('broadcastCounter').innerText = this.value.length + '/180'"></textarea>

        <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #64748B; margin-top: -4px;">
          <span>LoRa payload limit</span>
          <span id="broadcastCounter" style="font-family: monospace; font-weight: 600;">0/180</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px;">
          <button class="broadcast-preset-pill" onclick="window.app.fillBroadcastPreset('Flood alert: avoid riverside road')">
            Flood alert: avoid riverside road
          </button>
          <button class="broadcast-preset-pill" onclick="window.app.fillBroadcastPreset('Medical help needed at gate 3')">
            Medical help needed at gate 3
          </button>
          <button class="broadcast-preset-pill" onclick="window.app.fillBroadcastPreset('Safe shelter available, second floor')">
            Safe shelter available, second floor
          </button>
        </div>
      </div>

      <!-- PRIORITY Section -->
      <div class="settings-section-header">PRIORITY</div>
      <div class="broadcast-priority-grid" style="margin-bottom: 20px;">
        <button class="broadcast-priority-btn" onclick="window.app.selectBroadcastPriority(this, 'info')">Info</button>
        <button class="broadcast-priority-btn active warning" onclick="window.app.selectBroadcastPriority(this, 'warning')">Warning</button>
        <button class="broadcast-priority-btn" onclick="window.app.selectBroadcastPriority(this, 'critical')">Critical</button>
      </div>

      <!-- RECIPIENTS Section -->
      <div class="settings-section-header">RECIPIENTS</div>
      <div class="settings-card" style="margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600; color: white;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            All nearby users
          </div>
          <span style="font-size: 12px; font-weight: 700; color: #94A3B8;">4 nodes</span>
        </div>
        <div style="border-top: 1px solid #1E2D4A; margin: 4px 0;"></div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600; color: white;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
            Relay hops
          </div>
          <span style="font-size: 12px; font-weight: 700; color: #94A3B8;">3 max</span>
        </div>
      </div>

      <!-- Action Button -->
      <button class="login-primary-btn" onclick="window.app.sendBroadcastMessage()">
        Send Broadcast
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </button>

    </div>
  `,

  // 12. Emergency SOS Screen
  'emergency-sos': () => `
    <div class="animate-fade-in" style="padding-bottom: 20px; text-align: center;">

      <!-- Giant Countdown Circle Button -->
      <div class="sos-circle-wrapper">
        <div class="sos-circle-bg"></div>
        <button class="sos-circle-btn" id="sosCircleBtn" onclick="if(window.app.sosActive || window.app.sosCountdownValue > 0 || window.app.sosAlarmRinging) { window.app.cancelSOS(); } else { window.app.startSOSCountdown(); }">
          <div id="sosCountNum" class="sos-countdown-num" style="font-size: 48px;">SOS</div>
          <div id="sosTapLabel" class="sos-tap-cancel-label">TAP TO TRIGGER</div>
        </button>
      </div>

      <!-- Cancel / Stop SOS Pill Button -->
      <button class="sos-cancel-btn" id="sosCancelBtn" onclick="window.app.cancelSOS()" style="display: ${window.app.sosCountdownValue > 0 || window.app.sosAlarmRinging ? 'inline-flex' : 'none'};">
        ✕ Cancel SOS
      </button>

      <!-- EMERGENCY TYPE Pills -->
      <div class="settings-section-header" style="text-align: left; margin-bottom: 10px;">EMERGENCY TYPE</div>
      <div class="sos-type-pills">
        <button class="sos-type-btn active" onclick="document.querySelectorAll('.sos-type-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active'); document.getElementById('sosTypeVal').innerText='Medical';">Medical</button>
        <button class="sos-type-btn" onclick="document.querySelectorAll('.sos-type-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active'); document.getElementById('sosTypeVal').innerText='Fire';">Fire</button>
        <button class="sos-type-btn" onclick="document.querySelectorAll('.sos-type-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active'); document.getElementById('sosTypeVal').innerText='Accident';">Accident</button>
        <button class="sos-type-btn" onclick="document.querySelectorAll('.sos-type-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active'); document.getElementById('sosTypeVal').innerText='Assault';">Assault</button>
        <button class="sos-type-btn" onclick="document.querySelectorAll('.sos-type-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active'); document.getElementById('sosTypeVal').innerText='Trapped';">Trapped</button>
      </div>

      <!-- 4 Telemetry Grid Cards -->
      <div class="dash-telemetry-grid">
        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(0, 132, 255, 0.12); color: #0084FF;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div style="text-align: left;">
            <div class="dash-tele-label">GPS</div>
            <div class="dash-tele-val" style="font-size: 11px;">19.0760 N, 72.8777 E</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(16, 185, 129, 0.12); color: #10B981;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="11" x2="23" y2="13"/></svg>
          </div>
          <div style="text-align: left;">
            <div class="dash-tele-label">BATTERY</div>
            <div class="dash-tele-val" style="color: #10B981;">88%</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(245, 158, 11, 0.12); color: #F59E0B;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div style="text-align: left;">
            <div class="dash-tele-label">TIME</div>
            <div class="dash-tele-val">18:42 IST</div>
          </div>
        </div>

        <div class="dash-tele-card">
          <div class="dash-tele-icon" style="background: rgba(239, 68, 68, 0.12); color: #EF4444;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 1 1.71 3h16.94a2 2 0 0 1 1.71-3L13.71 3.86a2 2 0 0 1-3.42 0z"/></svg>
          </div>
          <div style="text-align: left;">
            <div class="dash-tele-label">TYPE</div>
            <div class="dash-tele-val" id="sosTypeVal" style="color: #EF4444;">Medical</div>
          </div>
        </div>
      </div>

    </div>
  `,

  // 13. Live GPS Screen
  'live-gps': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Live GPS Telemetry</h2>
          <p class="card-subtitle">Hardware GNSS 3D Satellite Lock</p>
        </div>
        <span class="status-pill connected">12 Satellites</span>
      </div>

      <div class="md-card glass" style="text-align: center; padding: 24px; margin-bottom: 14px;">
        <div style="color: var(--md-sys-color-primary); margin-bottom: 10px;">${Icons.gps('', 48)}</div>
        <h3 style="font-size: 24px; font-weight: 800; font-family: var(--font-family-mono);">${state.userLocation.lat.toFixed(6)}° N</h3>
        <h3 style="font-size: 24px; font-weight: 800; font-family: var(--font-family-mono); margin-bottom: 12px;">${state.userLocation.lng.toFixed(6)}° E</h3>
        <p style="font-size: 12px; color: var(--md-sys-color-success); font-weight: 600;">Accuracy: ±2.1 meters (HDOP 0.8)</p>
      </div>

      <div class="grid-2">
        <div class="md-card">
          <div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">ALTITUDE</div>
          <div style="font-size: 18px; font-weight: 700;">${state.userLocation.alt} m</div>
        </div>
        <div class="md-card">
          <div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">SPEED</div>
          <div style="font-size: 18px; font-weight: 700;">${state.userLocation.speed} km/h</div>
        </div>
      </div>
    </div>
  `,

  // 14. Offline Map Screen
  'offline-map': () => `
    <div class="animate-fade-in" style="display: flex; flex-direction: column; height: 100%; padding-bottom: 20px;">
      
      <!-- Vector Map Canvas Box with Floating Overlays -->
      <div class="map-canvas-wrapper" id="mapContainer">
        <canvas id="vectorMapCanvas" width="380" height="320" style="width: 100%; height: 100%; display: block;"></canvas>
        
        <!-- Floating Right Controls Stack -->
        <div class="map-floating-controls">
          <button class="map-control-btn" onclick="alert('Map Zoom Out')" title="Zoom Out">➖</button>
          <button class="map-control-btn" onclick="alert('Centering Location')" title="Center Location">🎯</button>
          <button class="map-control-btn" onclick="alert('Map Layers Menu')" title="Map Layers">📚</button>
        </div>
      </div>

      <!-- MARKERS ON MAP Header -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <div class="settings-section-header" style="margin: 0;">MARKERS ON MAP</div>
        <button onclick="window.app.setScreen('route-viz-screen')" style="background: none; border: none; font-size: 13px; font-weight: 700; color: #0084FF; cursor: pointer;">
          Routing ➔
        </button>
      </div>

      <!-- Marker Card 1: Aarav Mehta -->
      <div class="map-marker-card">
        <div>
          <div class="map-marker-name">Aarav Mehta</div>
          <div class="map-marker-coords">19.0760° N, 72.8777° E</div>
        </div>
        <span class="map-marker-dist-pill green">48 M</span>
      </div>

      <!-- Marker Card 2: Sara Iyer -->
      <div class="map-marker-card">
        <div>
          <div class="map-marker-name">Sara Iyer</div>
          <div class="map-marker-coords">19.0771° N, 72.8790° E</div>
        </div>
        <span class="map-marker-dist-pill green">132 M</span>
      </div>

      <!-- Marker Card 3: Rescue Team Alpha -->
      <div class="map-marker-card">
        <div>
          <div class="map-marker-name">Rescue Team Alpha</div>
          <div class="map-marker-coords">19.0785° N, 72.8812° E</div>
        </div>
        <span class="map-marker-dist-pill yellow">310 M</span>
      </div>

      <!-- Marker Card 4: Incident Beacon -->
      <div class="map-marker-card">
        <div>
          <div class="map-marker-name">Incident Beacon (Marcus)</div>
          <div class="map-marker-coords">19.0795° N, 72.8842° E</div>
        </div>
        <span class="map-marker-dist-pill red">850 M</span>
      </div>

    </div>
  `,

  // 15. Route Visualization Screen
  'route-viz-screen': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Multi-Hop Routing</h2>
          <p class="card-subtitle">Live packet transmission flow simulation</p>
        </div>
        <span class="status-pill connected">Route Health: 99%</span>
      </div>

      <div class="canvas-container" style="margin-bottom: 14px;">
        <canvas id="topologyCanvas" class="topology-canvas"></canvas>
      </div>

      <div class="md-card glass">
        <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 8px;">Active Mesh Path:</h4>
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-family: var(--font-family-mono);">
          <span style="color: var(--md-sys-color-primary);">My Node</span>
          <span>➜ Hop 1</span>
          <span>➜ Hop 2</span>
          <span style="color: var(--md-sys-color-success);">Target</span>
        </div>
      </div>
    </div>
  `,

  // 16. Rescue Team Screen
  'rescue-team': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Search & Rescue Units</h2>
          <p class="card-subtitle">Deployed field rescue teams</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${state.rescueTeams.map(team => `
          <div class="md-card glass">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
              <div>
                <h4 style="font-size: 16px; font-weight: 700;">${team.name}</h4>
                <p style="font-size: 12px; color: var(--md-sys-color-on-surface-variant);">${team.teamCount} Rescuers Deployed</p>
              </div>
              <span class="status-pill connected">${team.status}</span>
            </div>

            <div class="grid-2" style="background: var(--md-sys-color-surface-variant); padding: 8px; border-radius: var(--radius-sm); margin-bottom: 10px; font-size: 12px;">
              <div>Distance: <strong>${team.distance}</strong></div>
              <div>Estimated ETA: <strong>${team.eta}</strong></div>
            </div>

            <button class="md-btn" onclick="alert('Calling ${team.name} via LoRa Voice Relay...')" style="width: 100%; font-size: 13px;">
              Direct Mesh Voice Dispatch
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  // 17. Health Dashboard Screen
  'health-dashboard': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Biometric Telemetry</h2>
          <p class="card-subtitle">IoT Wearable Health Sync</p>
        </div>
        <span class="status-pill connected">Normal Vitals</span>
      </div>

      <div class="grid-2" style="margin-bottom: 14px;">
        <div class="md-card" style="border-color: rgba(244, 63, 94, 0.4);">
          <div style="color: #F43F5E; margin-bottom: 4px;">${Icons.heart('', 24)}</div>
          <div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">HEART RATE</div>
          <div style="font-size: 24px; font-weight: 800; color: #F43F5E;">${state.health.heartRate} <span style="font-size: 12px;">BPM</span></div>
        </div>

        <div class="md-card" style="border-color: rgba(59, 130, 246, 0.4);">
          <div style="color: var(--md-sys-color-primary); margin-bottom: 4px;">${Icons.heart('', 24)}</div>
          <div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">BODY TEMP</div>
          <div style="font-size: 24px; font-weight: 800; color: var(--md-sys-color-primary);">${state.health.bodyTemp} <span style="font-size: 12px;">°C</span></div>
        </div>
      </div>

      <div class="canvas-container" style="height: 180px; aspect-ratio: auto;">
        <canvas id="ecgCanvas"></canvas>
      </div>
    </div>
  `,

  // 18. Incident Report Screen
  'incident-report': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Incident Timeline</h2>
          <p class="card-subtitle">Local & mesh emergency logs</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column;">
        ${state.incidents.map(inc => `
          <div class="timeline-item">
            <div class="timeline-icon">
              ${Icons.incident('', 18)}
            </div>
            <div class="md-card" style="flex: 1;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
                <h4 style="font-size: 14px; font-weight: 700;">${inc.type}</h4>
                <span class="status-pill connected">${inc.status}</span>
              </div>
              <p style="font-size: 12px; color: var(--md-sys-color-on-surface-variant); margin-bottom: 6px;">${inc.location} • ${inc.time}</p>
              <p style="font-size: 12px;">${inc.notes}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  // 19. Notifications Screen
  notifications: () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">System Alerts</h2>
          <p class="card-subtitle">Mesh & Device notifications</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 10px;">
        <div class="md-card" style="border-left: 4px solid var(--md-sys-color-emergency);">
          <h4 style="font-size: 14px; font-weight: 700; color: var(--md-sys-color-emergency);">SOS Alert Detected</h4>
          <p style="font-size: 12px;">Node Marcus Vance triggered SOS at Grid 4.</p>
          <span style="font-size: 10px; color: var(--md-sys-color-on-surface-variant);">2 mins ago</span>
        </div>

        <div class="md-card" style="border-left: 4px solid var(--md-sys-color-primary);">
          <h4 style="font-size: 14px; font-weight: 700;">Mesh Node Joined</h4>
          <p style="font-size: 12px;">Dr. Sarah Jenkins connected to Hop 1.</p>
          <span style="font-size: 10px; color: var(--md-sys-color-on-surface-variant);">15 mins ago</span>
        </div>
      </div>
    </div>
  `,

  // 20. Message History Screen
  'message-history': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Message History</h2>
          <p class="card-subtitle">Searchable offline mesh log</p>
        </div>
      </div>

      <div class="md-card">
        <input type="text" class="md-input" placeholder="Search transmission logs..." style="margin-bottom: 12px;">
        <p style="font-size: 12px; color: var(--md-sys-color-on-surface-variant);">Showing 12 cached mesh transmissions.</p>
      </div>
    </div>
  `,

  // 21. Device Status Screen
  'device-status': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">ESP32 Hardware Diagnostics</h2>
          <p class="card-subtitle">${state.device.name} Status</p>
        </div>
      </div>

      <div class="md-card glass">
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; justify-content: space-between;">
            <span>BLE Connection:</span>
            <strong style="color: var(--md-sys-color-success);">Connected</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span>LoRa Radio:</span>
            <strong style="color: #8B5CF6;">915 MHz Mesh Active</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span>Firmware:</span>
            <strong style="font-family: var(--font-family-mono);">${state.device.firmware}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span>Board Temperature:</span>
            <strong>${state.device.temperature}°C</strong>
          </div>
        </div>
      </div>
    </div>
  `,

  // 22. Settings Screen
  settings: () => `
    <div class="animate-fade-in" style="padding-bottom: 20px;">
      
      <!-- APPEARANCE -->
      <div class="settings-section-header">APPEARANCE</div>
      <div class="settings-card">
        <div class="settings-item">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="settings-icon-circle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </div>
            <div>
              <div class="settings-title">Dark theme</div>
              <div class="settings-subtitle">Recommended for night rescue</div>
            </div>
          </div>
          <label class="custom-switch">
            <input type="checkbox" ${state.theme === 'dark' ? 'checked' : ''} onclick="window.app.toggleTheme()">
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <!-- NOTIFICATIONS -->
      <div class="settings-section-header">NOTIFICATIONS</div>
      <div class="settings-card">
        <div class="settings-item">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="settings-icon-circle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            </div>
            <div>
              <div class="settings-title">Mesh alerts</div>
              <div class="settings-subtitle">Broadcast and node updates</div>
            </div>
          </div>
          <label class="custom-switch">
            <input type="checkbox" checked onclick="alert('Mesh Alerts updated.')">
            <span class="switch-slider"></span>
          </label>
        </div>

        <div style="border-top: 1px solid #1E2D4A; margin: 2px 0;"></div>

        <div class="settings-item">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="settings-icon-circle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div>
              <div class="settings-title">SOS priority sound</div>
              <div class="settings-subtitle">Override silent mode</div>
            </div>
          </div>
          <label class="custom-switch">
            <input type="checkbox" checked onclick="alert('SOS Priority Sound updated.')">
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <!-- CONNECTIVITY -->
      <div class="settings-section-header">CONNECTIVITY</div>
      <div class="settings-card">
        <div class="settings-item">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div class="settings-icon-circle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M6.5 6.5l11 11L12 23V1l5.5 5.5-11 11"/></svg>
            </div>
            <div>
              <div class="settings-title">Auto reconnect BLE</div>
              <div class="settings-subtitle">Re-pair last device</div>
            </div>
          </div>
          <label class="custom-switch">
            <input type="checkbox" checked onclick="window.app.toggleAutoReconnect()">
            <span class="switch-slider"></span>
          </label>
        </div>

        <div style="border-top: 1px solid #1E2D4A; margin: 2px 0;"></div>

        <div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div class="settings-icon-circle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div class="settings-title">GPS interval</div>
              </div>
            </div>
            <span id="gpsIntervalVal" style="font-size: 13px; font-weight: 700; color: #94A3B8;">30 s</span>
          </div>
          <input type="range" min="5" max="120" value="30" class="custom-range-slider" oninput="document.getElementById('gpsIntervalVal').innerText = this.value + ' s'">
        </div>
      </div>

      <!-- MORE -->
      <div class="settings-section-header">MORE</div>

      <!-- Profile -->
      <div class="settings-item-clickable" onclick="window.app.setScreen('register')">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div>
            <div class="settings-title">Profile</div>
            <div class="settings-subtitle">Personal & medical details</div>
          </div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>

      <!-- BLE settings -->
      <div class="settings-item-clickable" onclick="window.app.setScreen('ble-pairing')">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M6.5 6.5l11 11L12 23V1l5.5 5.5-11 11"/></svg>
          </div>
          <div>
            <div class="settings-title">BLE settings</div>
            <div class="settings-subtitle">Pair or replace device</div>
          </div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>

      <!-- Map settings -->
      <div class="settings-item-clickable" onclick="window.app.setScreen('offline-map')">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/></svg>
          </div>
          <div>
            <div class="settings-title">Map settings</div>
            <div class="settings-subtitle">Offline tile cache: 240 MB</div>
          </div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>

      <!-- Diagnostics -->
      <div class="settings-item-clickable" onclick="window.app.setScreen('admin-diagnostics')">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </div>
          <div>
            <div class="settings-title">Diagnostics</div>
            <div class="settings-subtitle">Network & hardware stats</div>
          </div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>

      <!-- About SmartShield -->
      <div class="settings-item-clickable" onclick="window.app.setScreen('about')">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
          <div>
            <div class="settings-title">About SmartShield</div>
            <div class="settings-subtitle">Version 2.4.1</div>
          </div>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>

      <!-- Security -->
      <div class="settings-item-clickable" style="cursor: default;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div>
            <div class="settings-title">Security</div>
          </div>
        </div>
        <span style="font-size: 11px; font-weight: 800; color: #10B981; letter-spacing: 0.5px;">AES-256 ON</span>
      </div>

      <!-- Language -->
      <div class="settings-item-clickable" style="cursor: default;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="settings-icon-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <div>
            <div class="settings-title">Language</div>
          </div>
        </div>
        <span style="font-size: 12px; font-weight: 600; color: #64748B;">English (IN)</span>
      </div>

    </div>
  `,

  // 23. About Screen
  about: () => `
    <div class="animate-fade-in" style="text-align: center; padding: 20px 0;">
      <div style="width: 80px; height: 80px; border-radius: 50%; background: rgba(59,130,246,0.15); color: var(--md-sys-color-primary); display: inline-flex; justify-content: center; align-items: center; margin-bottom: 16px;">
        ${Icons.shield('', 48)}
      </div>
      <h2 style="font-size: 22px; font-weight: 800;">SmartShield</h2>
      <p style="font-size: 13px; color: var(--md-sys-color-primary); font-weight: 600; margin-bottom: 16px;">v1.0.0 Production</p>
      
      <p style="font-size: 13px; color: var(--md-sys-color-on-surface-variant); max-width: 300px; margin: 0 auto 20px; line-height: 1.5;">
        Offline Smart Human Safety Device & Emergency Alert System powered by ESP32, BLE, and LoRa Mesh technology.
      </p>

      <div class="md-card" style="text-align: left;">
        <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">Architectural Highlights:</h4>
        <ul style="font-size: 12px; color: var(--md-sys-color-on-surface-variant); padding-left: 20px; display: flex; flex-direction: column; gap: 4px;">
          <li>Zero Cloud / Internet Dependency</li>
          <li>AES-256 E2E Encrypted Mesh</li>
          <li>Peer-to-Peer Multi-Hop Relay</li>
        </ul>
      </div>
    </div>
  `,

  // 24. Admin / Diagnostics Screen
  'admin-diagnostics': () => `
    <div class="animate-fade-in">
      <div class="card-header">
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">Network Diagnostics</h2>
          <p class="card-subtitle">Advanced Engineering Panel</p>
        </div>
        <span class="status-pill connected">Healthy</span>
      </div>

      <div class="grid-2" style="margin-bottom: 14px;">
        <div class="md-card">
          <div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">PACKET LOSS</div>
          <div style="font-size: 20px; font-weight: 800; color: var(--md-sys-color-success);">0.04%</div>
        </div>
        <div class="md-card">
          <div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant);">CPU LOAD</div>
          <div style="font-size: 20px; font-weight: 800; color: var(--md-sys-color-primary);">14%</div>
        </div>
      </div>

      <div class="md-card glass">
        <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">NMEA Satellite Stream Console:</h4>
        <div style="font-family: var(--font-family-mono); font-size: 10px; background: #000; padding: 10px; border-radius: var(--radius-sm); color: #10B981; height: 120px; overflow-y: auto;">
          $GPGGA,123519,2836.834,N,07712.540,E,1,08,0.9,545.4,M*47<br>
          $GPRMC,123519,A,2836.834,N,07712.540,E,022.4,084.4,230394,003.1,W*6A<br>
          $LORA_MESH_ACK: NODE-101 RSSI=-62 dBm SNR=10.5dB HOPS=1<br>
          $BLE_HEARTBEAT: OK 24:6F:28:B2:A1:D4
        </div>
      </div>
    </div>
  `
};
