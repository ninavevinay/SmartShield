/* SmartShield HTML5 Canvas Radar Sweeper Module */

export class RadarSweeper {
  constructor(canvasId, nodes) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.nodes = nodes || [];
    this.angle = 0;
    this.animId = null;

    this.init();
  }

  init() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
    this.centerX = this.canvas.width / 2;
    this.centerY = this.canvas.height / 2;
    this.radius = Math.min(this.centerX, this.centerY) - 20;

    this.start();
  }

  start() {
    const draw = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Radar Concentric Circles
      this.ctx.strokeStyle = 'rgba(59, 130, 246, 0.2)';
      this.ctx.lineWidth = 1;

      for (let r = 1; r <= 3; r++) {
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, (this.radius / 3) * r, 0, Math.PI * 2);
        this.ctx.stroke();
      }

      // Crosshair Lines
      this.ctx.beginPath();
      this.ctx.moveTo(this.centerX - this.radius, this.centerY);
      this.ctx.lineTo(this.centerX + this.radius, this.centerY);
      this.ctx.moveTo(this.centerX, this.centerY - this.radius);
      this.ctx.lineTo(this.centerX, this.centerY + this.radius);
      this.ctx.stroke();

      // Sweeping Beam Gradient
      this.angle += 0.03;
      if (this.angle > Math.PI * 2) this.angle = 0;

      const beamGradient = this.ctx.createConicGradient(this.angle, this.centerX, this.centerY);
      beamGradient.addColorStop(0, 'rgba(59, 130, 246, 0.4)');
      beamGradient.addColorStop(0.15, 'rgba(59, 130, 246, 0.05)');
      beamGradient.addColorStop(0.3, 'transparent');

      this.ctx.fillStyle = beamGradient;
      this.ctx.beginPath();
      this.ctx.arc(this.centerX, this.centerY, this.radius, 0, Math.PI * 2);
      this.ctx.fill();

      // Center Self Node Indicator
      this.ctx.fillStyle = '#2563EB';
      this.ctx.beginPath();
      this.ctx.arc(this.centerX, this.centerY, 6, 0, Math.PI * 2);
      this.ctx.fill();

      // Node Blips
      const angles = [0.4, 1.8, 3.2, 4.5, 5.7];
      const distRatios = [0.35, 0.55, 0.75, 0.85, 0.6];

      this.nodes.forEach((node, i) => {
        const a = angles[i % angles.length];
        const dist = distRatios[i % distRatios.length] * this.radius;

        const nx = this.centerX + Math.cos(a) * dist;
        const ny = this.centerY + Math.sin(a) * dist;

        // Blip Glow
        this.ctx.fillStyle = node.status === 'warning' ? '#EF4444' : '#10B981';
        this.ctx.beginPath();
        this.ctx.arc(nx, ny, 5, 0, Math.PI * 2);
        this.ctx.fill();

        // Node Label
        this.ctx.fillStyle = '#F8FAFC';
        this.ctx.font = '10px Roboto Mono, monospace';
        this.ctx.fillText(node.name.split(' ')[0], nx + 8, ny + 3);
      });

      this.animId = requestAnimationFrame(draw);
    };

    draw();
  }

  stop() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }
}
