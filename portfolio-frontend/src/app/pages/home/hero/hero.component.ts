import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSection } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="hero" class="hero-section">
      <div class="glow-bg glow-1"></div>
      <div class="glow-bg glow-2"></div>

      <div class="container hero-container">
        <div class="hero-content">
          <div class="greeting-badge">
            <i class="fa-solid fa-code"></i> {{ heroData?.greeting || "Hello, I'm" }}
          </div>

          <h1 class="hero-name">
            {{ heroData?.name || "Prateek" }}
          </h1>

          <div class="typed-wrap">
            <span class="static-prefix">I build </span>
            <span class="typed-title gradient-text">{{ currentTitle }}</span>
            <span class="cursor">|</span>
          </div>

          <p class="hero-subtitle">
            {{ heroData?.subtitle || "I specialize in building scalable web applications with Java, Spring Boot, and Angular." }}
          </p>

          <div class="hero-actions">
            <a href="#contact" class="btn btn-primary">
              Get In Touch <i class="fa-solid fa-paper-plane"></i>
            </a>
            <a href="#projects" class="btn btn-secondary">
              View Work <i class="fa-solid fa-arrow-down"></i>
            </a>
          </div>

          <div class="tech-stack-strip">
            <span>Tech Stack:</span>
            <div class="tech-icons">
              <i class="fa-brands fa-java" title="Java"></i>
              <i class="fa-solid fa-leaf" title="Spring Boot"></i>
              <i class="fa-brands fa-angular" title="Angular"></i>
              <i class="fa-solid fa-database" title="MySQL"></i>
              <i class="fa-brands fa-docker" title="Docker"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding-top: 100px;
      overflow: hidden;

      .glow-bg {
        position: absolute;
        width: 500px;
        height: 500px;
        border-radius: 50%;
        filter: blur(140px);
        opacity: 0.25;
        pointer-events: none;

        &.glow-1 {
          top: 10%;
          left: -10%;
          background: var(--color-primary);
        }

        &.glow-2 {
          bottom: 10%;
          right: -10%;
          background: var(--color-accent);
        }
      }

      .hero-container {
        position: relative;
        z-index: 1;
      }

      .hero-content {
        max-width: 800px;

        .greeting-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          border-radius: 30px;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.25);
          color: var(--color-accent);
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 24px;
        }

        .hero-name {
          font-size: 4.5rem;
          letter-spacing: -1.5px;
          margin-bottom: 12px;

          @media (max-width: 768px) {
            font-size: 3rem;
          }
        }

        .typed-wrap {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 600;
          margin-bottom: 24px;
          color: var(--text-secondary);

          @media (max-width: 768px) {
            font-size: 1.6rem;
          }

          .cursor {
            color: var(--color-accent);
            animation: blink 1s infinite;
          }
        }

        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--text-secondary);
          max-width: 620px;
          line-height: 1.7;
          margin-bottom: 40px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 50px;
        }

        .tech-stack-strip {
          display: flex;
          align-items: center;
          gap: 20px;
          color: var(--text-muted);
          font-size: 0.9rem;

          .tech-icons {
            display: flex;
            gap: 20px;
            font-size: 1.4rem;
            color: var(--text-secondary);

            i {
              transition: var(--transition-fast);
              &:hover {
                color: var(--color-accent);
                transform: translateY(-3px);
              }
            }
          }
        }
      }
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  @Input() heroData: HeroSection | null = null;

  titlesList: string[] = ['Full-Stack Applications', 'Java Microservices', 'Modern Angular Web Apps'];
  currentTitleIndex = 0;
  currentTitle = '';
  private timer: any;

  ngOnInit() {
    if (this.heroData?.titles) {
      try {
        const parsed = JSON.parse(this.heroData.titles);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.titlesList = parsed;
        }
      } catch (e) {}
    }
    this.startTypingEffect();
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  private startTypingEffect() {
    let charIndex = 0;
    let isDeleting = false;
    this.currentTitle = '';

    this.timer = setInterval(() => {
      const fullText = this.titlesList[this.currentTitleIndex];

      if (!isDeleting) {
        this.currentTitle = fullText.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === fullText.length) {
          isDeleting = true;
          setTimeout(() => {}, 1500);
        }
      } else {
        this.currentTitle = fullText.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          this.currentTitleIndex = (this.currentTitleIndex + 1) % this.titlesList.length;
        }
      }
    }, 120);
  }
}
