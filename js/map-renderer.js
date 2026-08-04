/* SmartShield Vector Offline Map Canvas Renderer */

export class OfflineMapRenderer {
  constructor(canvasId, state) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.state = state;
    this.pulse = 0;
    this.animating = true;
    this.init();
  }

  init() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    const width = (parent && parent.clientWidth) ? parent.clientWidth : 380;
    const height = (parent && parent.clientHeight) ? parent.clientHeight : 320;
    
    this.canvas.width = width;
    this.canvas.height = height;

    this.startAnimation();
  }

  startAnimation() {
    const animate = () => {
      if (!this.canvas || !document.getElementById(this.canvas.id)) {
        this.animating = false;
        return;
      }
      this.pulse = (this.pulse + 0.4) % 100;
      this.render();
      if (this.animating) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }

  stop() {
    this.animating = false;
  }

  render() {
    if (!this.ctx || !this.canvas) return;
    const w = this.canvas.width || 380;
    const h = this.canvas.height || 320;

    this.ctx.clearRect(0, 0, w, h);

    // Dark Map Base Background (#0A1120)
    this.ctx.fillStyle = '#0A1120';
    this.ctx.fillRect(0, 0, w, h);

    // Grid Lines (#131E32)
    this.ctx.strokeStyle = 'rgba(30, 48, 77, 0.4)';
    this.ctx.lineWidth = 1;
    const step = 45;
    for (let x = 0; x < w; x += step) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, h);
      this.ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(w, y);
      this.ctx.stroke();
    }

    // Curved Dashed Trail Path (Top Right)
    this.ctx.strokeStyle = '#334155';
    this.ctx.lineWidth = 2.5;
    this.ctx.setLineDash([6, 6]);
    this.ctx.beginPath();
    this.ctx.moveTo(w * 0.2, h * 0.18);
    this.ctx.bezierCurveTo(w * 0.4, h * 0.1, w * 0.7, h * 0.28, w * 0.9, h * 0.2);
    this.ctx.stroke();
    this.ctx.setLineDash([]);

    // Curved Teal Road/Path Line (Vertical-ish)
    this.ctx.strokeStyle = '#0EA5E9';
    this.ctx.lineWidth = 3;
    this.ctx.beginPath();
    this.ctx.moveTo(w * 0.42, 0);
    this.ctx.bezierCurveTo(w * 0.44, h * 0.3, w * 0.4, h * 0.6, w * 0.48, h);
    this.ctx.stroke();

    // Smooth Curved Blue River Line (Horizontal-ish)
    this.ctx.strokeStyle = '#1D4ED8';
    this.ctx.lineWidth = 4;
    this.ctx.beginPath();
    this.ctx.moveTo(0, h * 0.58);
    this.ctx.bezierCurveTo(w * 0.35, h * 0.48, w * 0.65, h * 0.68, w, h * 0.52);
    this.ctx.stroke();

    // Node Pins Coordinates
    const nodes = [
      { x: w * 0.45, y: h * 0.2, name: 'Rescue', type: 'rescue', color: '#F59E0B', icon: '🚑' },
      { x: w * 0.72, y: h * 0.25, name: 'Sara', type: 'peer', color: '#10B981', icon: '👤' },
      { x: w * 0.52, y: h * 0.42, name: 'You', type: 'user', color: '#0084FF', icon: '👤' },
      { x: w * 0.44, y: h * 0.62, name: 'Rahul', type: 'peer', color: '#10B981', icon: '👤' },
      { x: w * 0.68, y: h * 0.72, name: 'Incident', type: 'sos', color: '#EF4444', icon: '🚨' }
    ];

    // Render Node Circles & Labels
    nodes.forEach(n => {
      // SOS pulse effect
      if (n.type === 'sos') {
        const sR = 20 + (this.pulse % 20);
        this.ctx.fillStyle = 'rgba(239, 68, 68, ' + (1 - sR / 40) + ')';
        this.ctx.beginPath();
        this.ctx.arc(n.x, n.y, sR, 0, Math.PI * 2);
        this.ctx.fill();
      }

      // Outer circle
      this.ctx.fillStyle = n.color;
      this.ctx.beginPath();
      this.ctx.arc(n.x, n.y, 16, 0, Math.PI * 2);
      this.ctx.fill();

      // Inner Icon Text
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.font = '12px Inter';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(n.icon, n.x, n.y);

      // Name Label Below
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.font = 'bold 11px Inter';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(n.name, n.x, n.y + 26);
    });

    // Reset alignment
    this.ctx.textAlign = 'left';
    this.ctx.textBaseline = 'alphabetic';
  }
}
