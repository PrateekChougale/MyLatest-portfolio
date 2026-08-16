import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-energy-swirl',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Glowing 3D Emerald Energy Swirl Graphic on Left Margin (from aelradi.engineer) -->
    <div class="swirl-container">
      <canvas #swirlCanvas class="swirl-canvas"></canvas>
    </div>
  `,
  styles: [`
    .swirl-container {
      position: fixed;
      left: -2rem;
      top: 50%;
      transform: translateY(-50%);
      width: 260px;
      height: 520px;
      pointer-events: none;
      z-index: 5;
      opacity: 0.85;

      @media (max-width: 1200px) {
        display: none;
      }
    }

    .swirl-canvas {
      width: 100%;
      height: 100%;
      display: block;
      filter: drop-shadow(0 0 25px rgba(16, 185, 129, 0.7));
    }
  `]
})
export class EnergySwirlComponent implements AfterViewInit, OnDestroy {
  @ViewChild('swirlCanvas') swirlCanvasRef!: ElementRef<HTMLCanvasElement>;
  private animId: number | null = null;
  private time = 0;

  ngAfterViewInit() {
    this.initSwirl();
  }

  ngOnDestroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  private initSwirl() {
    if (!this.swirlCanvasRef) return;
    const canvas = this.swirlCanvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 260;
    canvas.height = 520;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.time += 0.025;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radiusX = 65;
      const radiusY = 190;
      const numLines = 24;

      for (let i = 0; i < numLines; i++) {
        const offset = (i / numLines) * Math.PI * 2;
        ctx.beginPath();

        for (let t = 0; t <= Math.PI * 4; t += 0.08) {
          const twist = t * 1.5 + this.time + offset;
          const x = centerX + Math.sin(twist) * (radiusX * Math.sin(t * 0.5));
          const y = centerY + (t - Math.PI * 2) * (radiusY / (Math.PI * 2));

          if (t === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const alpha = (Math.sin(this.time + offset) + 1) / 2 * 0.6 + 0.25;
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, `rgba(16, 185, 129, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(52, 211, 153, ${alpha * 0.9})`);
        gradient.addColorStop(1, `rgba(16, 185, 129, ${alpha * 0.3})`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      this.animId = requestAnimationFrame(render);
    };

    render();
  }
}
