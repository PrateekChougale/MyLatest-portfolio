import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-intro-canvas',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Skippable Splash Intro Overlay -->
    <div
      *ngIf="showIntro"
      class="intro-overlay"
      (click)="skipIntro()"
      role="button"
      tabindex="0"
      aria-label="Skip intro"
    >
      <canvas #introCanvas class="intro-canvas-elem"></canvas>
      <div class="intro-content">
        <div class="intro-logo">PC</div>
        <div class="intro-subtitle">PRATEEK CHOUGALE — PORTFOLIO</div>
      </div>
      <div class="skip-hint">Click anywhere to skip</div>
    </div>

    <!-- Ambient Background Interactive Canvas -->
    <canvas #bgCanvas class="bg-canvas-elem"></canvas>
  `,
  styles: [`
    .intro-overlay {
      position: fixed;
      inset: 0;
      z-index: 1000;
      background: #030014;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      animation: fadeIn 0.4s ease-out;
    }

    .intro-canvas-elem {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }

    .intro-content {
      position: relative;
      z-index: 10;
      text-align: center;
      pointer-events: none;
    }

    .intro-logo {
      font-family: var(--font-heading);
      font-size: 5rem;
      font-weight: 900;
      letter-spacing: -0.05em;
      color: #ffffff;
      background: linear-gradient(135deg, #ffffff 0%, #10b981 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: pulseGlow 2s infinite alternate;
    }

    .intro-subtitle {
      margin-top: 12px;
      font-size: 0.75rem;
      font-weight: 900;
      letter-spacing: 0.4em;
      color: rgba(255, 255, 255, 0.6);
      text-transform: uppercase;
    }

    .skip-hint {
      position: absolute;
      bottom: 32px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 10px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.3em;
      color: #6b7280;
      z-index: 10;
    }

    .bg-canvas-elem {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.45;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes pulseGlow {
      from { transform: scale(0.98); filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.2)); }
      to { transform: scale(1.02); filter: drop-shadow(0 0 25px rgba(16, 185, 129, 0.6)); }
    }
  `]
})
export class IntroCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('introCanvas') introCanvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('bgCanvas') bgCanvasRef!: ElementRef<HTMLCanvasElement>;

  showIntro = true;
  private introAnimId: number | null = null;
  private bgAnimId: number | null = null;

  ngAfterViewInit() {
    this.initIntroCanvas();
    this.initBgCanvas();

    // Auto dismiss splash after 4.5 seconds if user doesn't click
    setTimeout(() => {
      this.skipIntro();
    }, 4500);
  }

  ngOnDestroy() {
    if (this.introAnimId) cancelAnimationFrame(this.introAnimId);
    if (this.bgAnimId) cancelAnimationFrame(this.bgAnimId);
  }

  skipIntro() {
    this.showIntro = false;
    if (this.introAnimId) {
      cancelAnimationFrame(this.introAnimId);
      this.introAnimId = null;
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (this.bgCanvasRef?.nativeElement) {
      const canvas = this.bgCanvasRef.nativeElement;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  }

  private initIntroCanvas() {
    if (!this.introCanvasRef) return;
    const canvas = this.introCanvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; alpha: number }> = [];
    const count = Math.min(80, Math.floor(window.innerWidth / 15));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.8 + 0.2
      });
    }

    const render = () => {
      if (!this.showIntro) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16, 185, 129, ${p.alpha})`;
        ctx.fill();

        // draw lines between close particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      this.introAnimId = requestAnimationFrame(render);
    };

    render();
  }

  private initBgCanvas() {
    if (!this.bgCanvasRef) return;
    const canvas = this.bgCanvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: Array<{ x: number; y: number; speed: number; size: number; alpha: number }> = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() * 0.4 + 0.1,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.7 + 0.1
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const star of stars) {
        star.y -= star.speed;
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
      }

      this.bgAnimId = requestAnimationFrame(render);
    };

    render();
  }
}
