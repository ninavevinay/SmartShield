/* SmartShield Main Application Controller & Router */

import { state } from './state.js';
import { Icons } from './icons.js';
import { Screens } from './screens.js';
import { RadarSweeper } from './radar.js';
import { RouteVisualizer } from './route-viz.js';
import { HealthChart } from './health-chart.js';
import { OfflineMapRenderer } from './map-renderer.js';

class SmartShieldApp {
  constructor() {
    this.activeVisualizer = null;
    this.init();
  }

  init() {
    state.subscribe(() => this.render());
    this.render();
    this.setupGlobalEvents();
  }

  render() {
    const appTitle = document.getElementById('appTitle');
    const screenContent = document.getElementById('screenContent');
    const navDrawer = document.getElementById('navDrawer');
    const statusBar = document.querySelector('.status-bar-top');
    const bottomNav = document.querySelector('.bottom-nav-bar');

    if (!screenContent) return;

    // Toggle full-screen onboarding layout mode (hide default header/footer for splash, login, ble-pairing)
    const isFullOnboarding = ['splash', 'login', 'ble-pairing'].includes(state.currentScreen);

    if (statusBar) {
      statusBar.style.display = isFullOnboarding ? 'none' : 'flex';
    }
    if (bottomNav) {
      bottomNav.style.display = isFullOnboarding ? 'none' : 'flex';
    }

    if (isFullOnboarding) {
      screenContent.style.padding = '0';
    } else {
      screenContent.style.padding = '16px';
    }

    // Render Current Screen Content
    const renderer = Screens[state.currentScreen] || Screens['dashboard'];
    screenContent.innerHTML = renderer();

    // Update Header Title Bar dynamically
    if (appTitle) {
      if (state.currentScreen === 'dashboard') {
        appTitle.innerHTML = `<div style="font-size: 16px; font-weight: 800; color: var(--md-sys-color-on-surface);">Hi, Aarav</div><div style="font-size: 11px; color: var(--md-sys-color-on-surface-variant); font-weight: 500; margin-top: -2px;">You are protected</div>`;
      } else {
        const title = this.getScreenTitle(state.currentScreen);
        appTitle.innerHTML = `<div style="font-size: 16px; font-weight: 800; color: var(--md-sys-color-on-surface);">${title}</div>`;
      }
    }

    // Toggle Back to Dashboard Arrow Button Visibility
    const backToDashBtn = document.getElementById('backToDashBtn');
    if (backToDashBtn) {
      if (state.currentScreen === 'dashboard') {
        backToDashBtn.style.display = 'none';
      } else {
        backToDashBtn.style.display = 'inline-flex';
      }
    }

    // Handle Splash Screen Auto-Progress
    if (state.currentScreen === 'splash') {
      setTimeout(() => {
        const fillBar = document.getElementById('splashFillBar');
        if (fillBar) fillBar.style.width = '100%';
      }, 50);

      if (this.splashTimer) clearTimeout(this.splashTimer);
      this.splashTimer = setTimeout(() => {
        if (state.currentScreen === 'splash') {
          this.setScreen('login');
        }
      }, 2600);
    } else {
      if (this.splashTimer) clearTimeout(this.splashTimer);
    }

    // Highlight Active Bottom Navigation Pill
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.screen === state.currentScreen) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Close Drawer on Screen Change
    if (navDrawer) navDrawer.classList.remove('open');

    // Re-initialize active canvas visualizer if present on current screen
    setTimeout(() => this.initScreenVisualizers(), 50);
  }

  initScreenVisualizers() {
    if (this.activeVisualizer && this.activeVisualizer.stop) {
      this.activeVisualizer.stop();
    }

    if (state.currentScreen === 'mesh-radar') {
      this.activeVisualizer = new RadarSweeper('radarCanvas', state.nodes);
    } else if (state.currentScreen === 'route-viz-screen') {
      this.activeVisualizer = new RouteVisualizer('topologyCanvas');
    } else if (state.currentScreen === 'health-dashboard') {
      this.activeVisualizer = new HealthChart('ecgCanvas');
    } else if (state.currentScreen === 'offline-map') {
      this.activeVisualizer = new OfflineMapRenderer('vectorMapCanvas', state);
    }
  }

  getScreenTitle(screenId) {
    const titles = {
      splash: 'Splash Welcome',
      register: 'Device Registration',
      login: 'Terminal Login',
      'ble-pairing': 'BLE Hardware Scanner',
      dashboard: 'SmartShield Main Home',
      'mesh-radar': 'LoRa Mesh Radar',
      'nearby-users': 'Nearby Peer Nodes',
      'node-details': 'Mesh Node Detail',
      'personal-chat': 'Mesh Personal Chat',
      'group-chat': 'Group Emergency Channel',
      broadcast: 'Emergency All-Call Broadcast',
      'emergency-sos': 'EMERGENCY SOS',
      'live-gps': 'Live GNSS Telemetry',
      'offline-map': 'Offline Vector Map',
      'route-viz-screen': 'Multi-Hop Mesh Route',
      'rescue-team': 'Search & Rescue Units',
      'health-dashboard': 'IoT Health Telemetry',
      'incident-report': 'Incident Timeline Log',
      notifications: 'System Alert Feed',
      'message-history': 'Transmission History',
      'device-status': 'ESP32 Status',
      settings: 'App Settings',
      about: 'About SmartShield',
      'admin-diagnostics': 'Admin Diagnostics'
    };
    return titles[screenId] || 'SmartShield';
  }

  setScreen(screenId) {
    state.setScreen(screenId);
  }

  toggleTheme() {
    state.setTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  toggleFrameMode() {
    state.toggleFrameMode();
  }

  toggleDrawer() {
    const navDrawer = document.getElementById('navDrawer');
    if (navDrawer) navDrawer.classList.toggle('open');
  }

  setSelectedNodeById(nodeId) {
    const node = state.nodes.find(n => n.id === nodeId);
    if (node) state.setSelectedNode(node);
  }

  triggerSOS() {
    this.setScreen('emergency-sos');
  }

  startSOSCountdown() {
    this.sosCountdownValue = 5;
    this.sosActive = false;
    this.sosAlarmRinging = false;
    if (this.sosInterval) clearInterval(this.sosInterval);

    this.updateSOSUI();

    this.sosInterval = setInterval(() => {
      if (this.sosCountdownValue > 1) {
        this.sosCountdownValue -= 1;
        this.updateSOSUI();
        this.playBeepSound(600 + (5 - this.sosCountdownValue) * 150, 0.1);
      } else if (this.sosCountdownValue === 1) {
        this.sosCountdownValue = 0;
        clearInterval(this.sosInterval);
        this.sosActive = true;
        this.sosAlarmRinging = true;
        this.updateSOSUI();
        this.startAlarmSiren();
      }
    }, 1000);
  }

  cancelSOS() {
    if (this.sosInterval) clearInterval(this.sosInterval);
    this.sosCountdownValue = 5;
    this.sosActive = false;
    this.sosAlarmRinging = false;
    this.stopAlarmSiren();
    this.updateSOSUI();
  }

  updateSOSUI() {
    const numEl = document.getElementById('sosCountNum');
    const labelEl = document.getElementById('sosTapLabel');
    const cancelBtn = document.getElementById('sosCancelBtn');

    if (numEl) {
      if (this.sosAlarmRinging) {
        numEl.innerText = '🚨';
        numEl.style.fontSize = '48px';
      } else if (this.sosCountdownValue > 0) {
        numEl.innerText = this.sosCountdownValue;
        numEl.style.fontSize = '64px';
      } else {
        numEl.innerText = 'SOS';
        numEl.style.fontSize = '48px';
      }
    }

    if (labelEl) {
      if (this.sosAlarmRinging) {
        labelEl.innerText = 'ALARM RINGING!';
      } else if (this.sosCountdownValue > 0) {
        labelEl.innerText = 'TAP TO CANCEL';
      } else {
        labelEl.innerText = 'TAP TO START';
      }
    }

    if (cancelBtn) {
      if (this.sosAlarmRinging) {
        cancelBtn.innerHTML = '🛑 STOP ALARM';
        cancelBtn.style.background = '#DC2626';
        cancelBtn.style.borderColor = '#EF4444';
      } else if (this.sosCountdownValue > 0) {
        cancelBtn.innerHTML = '✕ Cancel SOS';
        cancelBtn.style.background = '#111A2E';
        cancelBtn.style.borderColor = '#1E2D4A';
      } else {
        cancelBtn.innerHTML = '✕ Cancel SOS';
        cancelBtn.style.background = '#111A2E';
        cancelBtn.style.borderColor = '#1E2D4A';
      }
    }
  }

  playBeepSound(freq, duration) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }

  startAlarmSiren() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.alarmCtx = new AudioCtx();
      this.alarmOsc = this.alarmCtx.createOscillator();
      this.alarmGain = this.alarmCtx.createGain();
      this.alarmOsc.type = 'sawtooth';
      this.alarmOsc.frequency.value = 880;
      this.alarmGain.gain.value = 0.2;

      this.alarmOsc.connect(this.alarmGain);
      this.alarmGain.connect(this.alarmCtx.destination);
      this.alarmOsc.start();

      let freqToggle = false;
      this.sirenInterval = setInterval(() => {
        if (this.alarmOsc && this.alarmCtx) {
          this.alarmOsc.frequency.setValueAtTime(freqToggle ? 880 : 440, this.alarmCtx.currentTime);
          freqToggle = !freqToggle;
        }
      }, 400);
    } catch (e) {}
  }

  stopAlarmSiren() {
    if (this.sirenInterval) clearInterval(this.sirenInterval);
    if (this.alarmOsc) {
      try { this.alarmOsc.stop(); } catch(e){}
    }
    if (this.alarmCtx) {
      try { this.alarmCtx.close(); } catch(e){}
    }
  }

  fillBroadcastPreset(text) {
    const textarea = document.getElementById('broadcastTextarea');
    const counter = document.getElementById('broadcastCounter');
    if (textarea) {
      textarea.value = text;
      if (counter) counter.innerText = text.length + '/180';
    }
  }

  selectBroadcastPriority(btn, type) {
    document.querySelectorAll('.broadcast-priority-btn').forEach(b => b.classList.remove('active', 'info', 'warning', 'critical'));
    btn.classList.add('active', type);
  }

  sendBroadcastMessage() {
    const textarea = document.getElementById('broadcastTextarea');
    if (textarea && textarea.value.trim()) {
      alert(`📡 MESH BROADCAST TRANSMITTED TO ALL MESH NODES!\nPayload: "${textarea.value.trim()}"`);
      textarea.value = '';
      const counter = document.getElementById('broadcastCounter');
      if (counter) counter.innerText = '0/180';
    } else {
      alert('Please enter or select a broadcast message.');
    }
  }

  sendChatMessage() {
    const input = document.getElementById('chatInput');
    if (input && input.value.trim()) {
      state.addPersonalMessage(input.value.trim());
      input.value = '';
    }
  }

  refreshBLEScan() {
    alert('Scanning nearby BLE 5.0 ESP32 devices...');
  }

  openQRModal() {
    alert('Opening Camera to Scan Node QR Code Key...');
  }

  toggleAutoReconnect() {
    alert('Auto-Reconnect settings updated.');
  }

  setupGlobalEvents() {
    window.app = this;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new SmartShieldApp();
});
