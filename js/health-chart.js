/* SmartShield Heart Rate ECG Chart Renderer Canvas */

export class HealthChart {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.xOffset = 0;
    this.init();
  }

  init() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
    this.start();
  }

  start() {
    const draw = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Grid background lines
      this.ctx.strokeStyle = 'rgba(244, 63, 94, 0.15)';
      this.ctx.lineWidth = 1;
      for (let x = 0; x < this.canvas.width; x += 20) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, 0);
        this.ctx.lineTo(x, this.canvas.height);
        this.ctx.stroke();
      }
      for (let y = 0; y < this.canvas.height; y += 20) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, y);
        this.ctx.lineTo(this.canvas.width, y);
        this.ctx.stroke();
      }

      // Live ECG Pulse Line
      this.ctx.strokeStyle = '#F43F5E';
      this.ctx.lineWidth = 2.5;
      this.ctx.shadowColor = '#F43F5E';
      this.ctx.shadowBlur = 10;
      this.ctx.beginPath();

      this.xOffset += 2;
      if (this.xOffset > this.canvas.width) this.xOffset = 0;

      const midY = this.canvas.height / 2;
      for (let x = 0; x < this.canvas.width; x++) {
        let y = midY;
        const cycle = (x + this.xOffset) % 180;
        
        if (cycle > 40 && cycle < 46) y = midY - 12; // P wave
        else if (cycle >= 46 && cycle < 50) y = midY + 8; // Q wave
        else if (cycle >= 50 && cycle < 56) y = midY - 45; // R peak!
        else if (cycle >= 56 && cycle < 62) y = midY + 22; // S wave
        else if (cycle >= 75 && cycle < 95) y = midY - 16; // T wave

        if (x === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }

      this.ctx.stroke();
      this.ctx.shadowBlur = 0;

      requestAnimationFrame(draw);
    };

    draw();
  }
}
