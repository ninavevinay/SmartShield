/* SmartShield Topology Route Packet Animation Canvas */

export class RouteVisualizer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.packetProgress = 0;
    this.init();
  }

  init() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;

    this.nodes = [
      { name: 'My ESP32', x: 50, y: this.canvas.height / 2, color: '#3B82F6' },
      { name: 'Hop 1 (Medic)', x: this.canvas.width * 0.35, y: this.canvas.height * 0.3, color: '#10B981' },
      { name: 'Hop 2 (Relay)', x: this.canvas.width * 0.65, y: this.canvas.height * 0.7, color: '#8B5CF6' },
      { name: 'Target Node', x: this.canvas.width - 60, y: this.canvas.height / 2, color: '#EF4444' }
    ];

    this.start();
  }

  start() {
    const draw = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Draw Hop Connections
      this.ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)';
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([6, 4]);

      this.ctx.beginPath();
      this.ctx.moveTo(this.nodes[0].x, this.nodes[0].y);
      this.ctx.lineTo(this.nodes[1].x, this.nodes[1].y);
      this.ctx.lineTo(this.nodes[2].x, this.nodes[2].y);
      this.ctx.lineTo(this.nodes[3].x, this.nodes[3].y);
      this.ctx.stroke();
      this.ctx.setLineDash([]);

      // Draw Nodes
      this.nodes.forEach(n => {
        this.ctx.fillStyle = n.color;
        this.ctx.beginPath();
        this.ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = '#F8FAFC';
        this.ctx.font = '10px Inter, sans-serif';
        this.ctx.fillText(n.name, n.x - 20, n.y + 20);
      });

      // Animated Packet Flow
      this.packetProgress += 0.015;
      if (this.packetProgress > 3) this.packetProgress = 0;

      let px, py;
      if (this.packetProgress <= 1) {
        const t = this.packetProgress;
        px = this.nodes[0].x + (this.nodes[1].x - this.nodes[0].x) * t;
        py = this.nodes[0].y + (this.nodes[1].y - this.nodes[0].y) * t;
      } else if (this.packetProgress <= 2) {
        const t = this.packetProgress - 1;
        px = this.nodes[1].x + (this.nodes[2].x - this.nodes[1].x) * t;
        py = this.nodes[1].y + (this.nodes[2].y - this.nodes[1].y) * t;
      } else {
        const t = this.packetProgress - 2;
        px = this.nodes[2].x + (this.nodes[3].x - this.nodes[2].x) * t;
        py = this.nodes[2].y + (this.nodes[3].y - this.nodes[2].y) * t;
      }

      // Glowing Packet Dot
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.shadowColor = '#3B82F6';
      this.ctx.shadowBlur = 12;
      this.ctx.beginPath();
      this.ctx.arc(px, py, 6, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      requestAnimationFrame(draw);
    };

    draw();
  }
}
