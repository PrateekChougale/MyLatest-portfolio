import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

@Component({
  selector: 'app-ribbon-canvas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Finer, Sleek 3D Mouse-Follow Light Ribbon Canvas -->
    <canvas #ribbonCanvas class="ribbon-canvas-elem"></canvas>
  `,
  styles: [`
    .ribbon-canvas-elem {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 1;
      opacity: 0.85;
    }
  `]
})
export class RibbonCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('ribbonCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private animId: number | null = null;
  private points: TrailPoint[] = [];
  private mouseX = window.innerWidth / 2;
  private mouseY = window.innerHeight / 2;
  private currX = window.innerWidth / 2;
  private currY = window.innerHeight / 2;
  private time = 0;

  ngAfterViewInit() {
    this.initCanvas();
  }

  ngOnDestroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  }

  @HostListener('window:resize')
  onResize() {
    if (this.canvasRef?.nativeElement) {
      this.canvasRef.nativeElement.width = window.innerWidth;
      this.canvasRef.nativeElement.height = window.innerHeight;
    }
  }

  private initCanvas() {
    if (!this.canvasRef) return;
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const maxPoints = 40;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.time += 0.035;

      // Smooth lag / fluid inertia towards mouse target
      this.currX += (this.mouseX - this.currX) * 0.14;
      this.currY += (this.mouseY - this.currY) * 0.14;

      this.points.unshift({
        x: this.currX,
        y: this.currY,
        vx: (this.mouseX - this.currX) * 0.05,
        vy: (this.mouseY - this.currY) * 0.05
      });

      if (this.points.length > maxPoints) {
        this.points.pop();
      }

      if (this.points.length > 2) {
        ctx.globalCompositeOperation = 'lighter';

        // Smaller, finer glowing neon ribbon strands
        const strands = [
          { phase: 0, color1: '#10b981', color2: '#34d399', width: 4.5, amp: 8 },
          { phase: Math.PI * 0.66, color1: '#22d3ee', color2: '#3b82f6', width: 3.2, amp: 6 },
          { phase: Math.PI * 1.33, color1: '#a855f7', color2: '#f59e0b', width: 2.2, amp: 5 }
        ];

        strands.forEach((strand) => {
          ctx.beginPath();
          for (let i = 0; i < this.points.length - 1; i++) {
            const p1 = this.points[i];
            const p2 = this.points[i + 1];

            const factor = 1 - i / this.points.length;
            const wave = Math.sin(this.time * 3.5 + i * 0.25 + strand.phase) * (strand.amp * factor);
            const cosWave = Math.cos(this.time * 3.5 + i * 0.25 + strand.phase) * (strand.amp * factor);

            const x1 = p1.x + wave;
            const y1 = p1.y + cosWave;
            const x2 = p2.x + wave;
            const y2 = p2.y + cosWave;

            if (i === 0) {
              ctx.moveTo(x1, y1);
            } else {
              const xc = (x1 + x2) / 2;
              const yc = (y1 + y2) / 2;
              ctx.quadraticCurveTo(x1, y1, xc, yc);
            }
          }

          const grad = ctx.createLinearGradient(
            this.points[0].x,
            this.points[0].y,
            this.points[this.points.length - 1].x,
            this.points[this.points.length - 1].y
          );
          grad.addColorStop(0, strand.color1);
          grad.addColorStop(0.5, strand.color2);
          grad.addColorStop(1, 'transparent');

          ctx.strokeStyle = grad;
          ctx.lineWidth = strand.width;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.shadowColor = strand.color1;
          ctx.shadowBlur = 10;
          ctx.stroke();
        });

        ctx.globalCompositeOperation = 'source-over';
      }

      this.animId = requestAnimationFrame(render);
    };

    render();
  }
}
