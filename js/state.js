/* SmartShield Application Reactive State Management */

class AppState {
  constructor() {
    this.currentScreen = 'splash'; // Initial screen flow: splash -> login -> ble-pairing -> dashboard
    this.theme = localStorage.getItem('smartshield_theme') || 'dark';
    this.frameMode = 'mobile'; // 'mobile' or 'fullscreen'
    
    // Telemetry & Hardware Status
    this.device = {
      name: 'ESP32-SmartShield-01',
      mac: '24:6F:28:B2:A1:D4',
      bleConnected: true,
      loraActive: true,
      loraFreq: '915 MHz',
      gpsLock: true,
      satellites: 12,
      battery: 88,
      batteryCharging: false,
      firmware: 'v2.4.1-MESH',
      ramUsage: 42,
      flashUsage: 68,
      temperature: 34.2,
      signalDbm: -68
    };

    // User Location Telemetry
    this.userLocation = {
      lat: 28.6139,
      lng: 77.2090,
      alt: 216,
      speed: 0.4,
      heading: 142,
      accuracy: 2.1
    };

    // User Profile
    this.user = {
      name: 'Commander Alex Mercer',
      phone: '+1 (555) 019-2834',
      emergencyContact: '+1 (555) 998-1122',
      role: 'Emergency Response Lead'
    };

    // Mesh Nodes (Nearby LoRa Peers)
    this.nodes = [
      { id: 'NODE-101', name: 'Dr. Sarah Jenkins', distance: '120m', rssi: -62, battery: 92, hops: 1, status: 'online', lat: 28.6148, lng: 77.2095, role: 'Field Medic' },
      { id: 'NODE-102', name: 'Officer Ramirez', distance: '340m', rssi: -74, battery: 78, hops: 1, status: 'online', lat: 28.6125, lng: 77.2082, role: 'Security' },
      { id: 'NODE-103', name: 'Rescue Team Alpha', distance: '580m', rssi: -85, battery: 65, hops: 2, status: 'online', lat: 28.6155, lng: 77.2110, role: 'Rescue Unit' },
      { id: 'NODE-104', name: 'Marcus Vance (Survivor)', distance: '850m', rssi: -92, battery: 34, hops: 3, status: 'warning', lat: 28.6110, lng: 77.2065, role: 'Civilian' },
      { id: 'NODE-105', name: 'Base Station Relay-01', distance: '1.2km', rssi: -98, battery: 99, hops: 2, status: 'online', lat: 28.6180, lng: 77.2040, role: 'Mesh Gateway' }
    ];

    // Personal & Group Messages
    this.messages = {
      personal: [
        { id: 1, sender: 'Dr. Sarah Jenkins', text: 'Alex, medical supplies deployed at Grid 4. Signal stable via Hop 1.', time: '10:42 AM', type: 'received', status: 'delivered' },
        { id: 2, sender: 'You', text: 'Copy Sarah. LoRa RSSI is strong. Advise when ready for evacuation.', time: '10:44 AM', type: 'sent', status: 'delivered' }
      ],
      group: [
        { id: 1, sender: 'Officer Ramirez', text: 'Team Bravo entering North Sector. Road clear.', time: '10:30 AM' },
        { id: 2, sender: 'Rescue Team Alpha', text: 'Perimeter secure. Transmitting mesh sync packet.', time: '10:35 AM' }
      ]
    };

    // Incident Timeline
    this.incidents = [
      { id: 'INC-204', type: 'Medical Emergency', location: 'Grid 4B (340m East)', time: '10:15 AM', status: 'Responding', priority: 'High', notes: 'Civilian with leg trauma. Medic assigned.' },
      { id: 'INC-203', type: 'Structural Hazard', location: 'Sector 2 (800m SW)', time: '09:40 AM', status: 'Active', priority: 'Warning', notes: 'Debris blocking access route.' },
      { id: 'INC-202', type: 'SOS Broadcast', location: 'Grid 1A (1.2km N)', time: '08:50 AM', status: 'Resolved', priority: 'Critical', notes: 'Evacuated successfully via Alpha Unit.' }
    ];

    // Rescue Teams
    this.rescueTeams = [
      { id: 'R-01', name: 'Alpha Search & Evac', distance: '450m', eta: '4 min', status: 'En Route', contact: '+1-555-0911', teamCount: 4 },
      { id: 'R-02', name: 'Bravo Heavy Extraction', distance: '1.1km', eta: '9 min', status: 'On Standby', contact: '+1-555-0912', teamCount: 6 },
      { id: 'R-03', name: 'Charlie Aerial Drone Unit', distance: '650m', eta: '2 min', status: 'Searching', contact: '+1-555-0913', teamCount: 2 }
    ];

    // Health Telemetry
    this.health = {
      heartRate: 76,
      bodyTemp: 36.8,
      spO2: 98,
      stressLevel: 'Normal',
      historicalBpm: [72, 75, 78, 74, 82, 79, 76]
    };

    // Emergency SOS State
    this.sosActive = false;
    this.sosCountdown = 3;
    this.selectedNodeForDetail = this.nodes[0];

    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this));
  }

  setScreen(screenId) {
    this.currentScreen = screenId;
    this.notify();
  }

  setTheme(themeMode) {
    this.theme = themeMode;
    localStorage.setItem('smartshield_theme', themeMode);
    document.documentElement.setAttribute('data-theme', themeMode);
    this.notify();
  }

  toggleFrameMode() {
    this.frameMode = this.frameMode === 'mobile' ? 'fullscreen' : 'mobile';
    const wrapper = document.querySelector('.app-viewport-wrapper');
    if (wrapper) {
      if (this.frameMode === 'fullscreen') {
        wrapper.classList.add('fullscreen-mode');
      } else {
        wrapper.classList.remove('fullscreen-mode');
      }
    }
    this.notify();
  }

  setSelectedNode(node) {
    this.selectedNodeForDetail = node;
    this.setScreen('node-details');
  }

  triggerSOS() {
    this.sosActive = true;
    this.notify();
  }

  cancelSOS() {
    this.sosActive = false;
    this.sosCountdown = 3;
    this.notify();
  }

  addPersonalMessage(text) {
    const newMsg = {
      id: Date.now(),
      sender: 'You',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'sent',
      status: 'delivered'
    };
    this.messages.personal.push(newMsg);
    this.notify();
  }
}

export const state = new AppState();
