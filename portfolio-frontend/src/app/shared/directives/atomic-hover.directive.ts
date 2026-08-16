import { Directive, ElementRef, OnInit, OnDestroy, HostListener } from '@angular/core';

@Directive({
  selector: '[appAtomicHover]',
  standalone: true
})
export class AtomicHoverDirective implements OnInit, OnDestroy {
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D | null;
  private animId: number | null = null;
  private isHovered = false;
  private isRgbMode = false;
  private mouseX = 0;
  private mouseY = 0;
  private targetX = 0;
  private targetY = 0;
  private time = 0;
  private hue = 0;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit() {
    const card = this.el.nativeElement;
    card.style.position = 'relative';

    // Create dynamic overlay canvas
    this.canvas = document.createElement('canvas');
    this.canvas.style.position = 'absolute';
    this.canvas.style.inset = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '20';
    this.canvas.style.borderRadius = 'inherit';

    card.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
  }

  ngOnDestroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }

  @HostListener('mouseenter', ['$event'])
  onMouseEnter(e: MouseEvent) {
    this.isHovered = true;
    this.updateCanvasSize();
    const rect = this.el.nativeElement.getBoundingClientRect();
    this.mouseX = this.targetX = e.clientX - rect.left;
    this.mouseY = this.targetY = e.clientY - rect.top;

    if (!this.animId) {
      this.loop();
    }
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    const rect = this.el.nativeElement.getBoundingClientRect();
    this.targetX = e.clientX - rect.left;
    this.targetY = e.clientY - rect.top;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.isHovered = false;
  }

  // Right-click toggles RGB mode on the card
  @HostListener('contextmenu', ['$event'])
  onRightClick(e: MouseEvent) {
    e.preventDefault();
    this.isRgbMode = !this.isRgbMode;
    this.createRipple(e);
  }

  // Click triggers an extra atomic energy burst
  @HostListener('click', ['$event'])
  onClick(e: MouseEvent) {
    this.createRipple(e);
  }

  private updateCanvasSize() {
    if (this.canvas) {
      const rect = this.el.nativeElement.getBoundingClientRect();
      this.canvas.width = rect.width;
      this.canvas.height = rect.height;
    }
  }

  private createRipple(e: MouseEvent) {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Show temporary RGB indicator or ripple ring
    if (this.ctx) {
      this.ctx.beginPath();
      this.ctx.arc(clickX, clickY, 40, 0, Math.PI * 2);
      this.ctx.strokeStyle = this.isRgbMode ? 'rgba(255, 0, 128, 0.8)' : 'rgba(16, 185, 129, 0.8)';
      this.ctx.lineWidth = 3;
      this.ctx.stroke();
    }
  }

  private loop = () => {
    if (!this.ctx || !this.canvas) return;

    // Smooth cursor interpolation
    this.mouseX += (this.targetX - this.mouseX) * 0.15;
    this.mouseY += (this.targetY - this.mouseY) * 0.15;
    this.time += 0.04;
    this.hue = (this.hue + 2) % 360;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (this.isHovered || Math.abs(this.targetX - this.mouseX) > 0.5) {
      const cx = this.mouseX;
      const cy = this.mouseY;

      // Color scheme selector
      const activeColor = this.isRgbMode
        ? `hsl(${this.hue}, 100%, 65%)`
        : '#34d399';
      const glowColor = this.isRgbMode
        ? `hsla(${this.hue}, 100%, 60%, 0.5)`
        : 'rgba(16, 185, 129, 0.4)';

      // 1. Draw glowing nucleus at cursor position
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      this.ctx.fillStyle = activeColor;
      this.ctx.shadowColor = glowColor;
      this.ctx.shadowBlur = 15;
      this.ctx.fill();

      // 2. Draw 3 revolving atomic orbits at 0deg, 60deg, 120deg
      const orbits = [0, Math.PI / 3, (2 * Math.PI) / 3];
      const rx = 45;
      const ry = 18;

      orbits.forEach((angle, idx) => {
        this.ctx!.save();
        this.ctx!.translate(cx, cy);
        this.ctx!.rotate(angle + this.time * 0.2);

        // Orbit ellipse path
        this.ctx!.beginPath();
        this.ctx!.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        this.ctx!.strokeStyle = this.isRgbMode
          ? `hsla(${(this.hue + idx * 60) % 360}, 100%, 70%, 0.35)`
          : 'rgba(52, 211, 153, 0.25)';
        this.ctx!.lineWidth = 1.2;
        this.ctx!.stroke();

        // Orbiting electron particle
        const t = this.time * (2 + idx * 0.5);
        const ex = rx * Math.cos(t);
        const ey = ry * Math.sin(t);

        const particleColor = this.isRgbMode
          ? `hsl(${(this.hue + idx * 120) % 360}, 100%, 70%)`
          : '#a7f3d0';

        this.ctx!.beginPath();
        this.ctx!.arc(ex, ey, 3.5, 0, Math.PI * 2);
        this.ctx!.fillStyle = particleColor;
        this.ctx!.shadowColor = particleColor;
        this.ctx!.shadowBlur = 12;
        this.ctx!.fill();

        this.ctx!.restore();
      });

      this.animId = requestAnimationFrame(this.loop);
    } else {
      this.animId = null;
    }
  };
}
