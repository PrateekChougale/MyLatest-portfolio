import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSection } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero-bento-section">
      <div class="bento-container">
        <!-- Box 1: Title Card -->
        <div class="bento-card card-title">
          <span aria-hidden="true" class="watermark-bg">PC</span>
          <div class="card-inner">
            <span class="status-badge">
              <span class="pulse-dot"></span>
              Full-Stack Java & Angular Engineer
            </span>
            <h1 class="main-title">
              PRATEEK<br />
              <span class="highlight-name">CHOUGALE</span>
            </h1>
          </div>
          <div class="gradient-divider"></div>
        </div>

        <!-- Box 2: Profile Image Card -->
        <div class="bento-card card-portrait">
          <img
            [src]="heroData?.cvUrl && heroData?.cvUrl !== '#' ? heroData?.cvUrl : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80'"
            alt="Prateek Chougale Profile"
            class="portrait-img"
          />
          <div class="portrait-vignette"></div>
        </div>

        <!-- Box 3: Craft & Tech Stack Card -->
        <div class="bento-card card-craft">
          <div>
            <h3 class="card-heading">
              <i class="fa-solid fa-microchip emerald-icon"></i> CRAFT
            </h3>
            <p class="craft-desc">
              Demonstrated expertise in <span class="white-text">enterprise Java, Spring Boot, Angular, and Microservices</span>, with <span class="white-text">3+ years of hands-on experience</span> engineering scalable digital solutions.
            </p>
          </div>
          <div class="craft-pills">
            <span class="tech-pill">Java</span>
            <span class="tech-pill">Spring Boot</span>
            <span class="tech-pill">Angular</span>
            <span class="tech-pill">Microservices</span>
            <span class="tech-pill">MySQL</span>
            <span class="tech-pill">Docker</span>
          </div>
        </div>

        <!-- Box 4: Mindset Card -->
        <div class="bento-card card-mindset">
          <div>
            <h3 class="card-heading">
              <i class="fa-solid fa-compass emerald-icon"></i> MINDSET
            </h3>
            <p class="mindset-desc">
              Excellence is a habit. <span class="italic-text">Precision and passion</span> drive every architectural decision — transforming complex enterprise logic into seamless user experiences.
            </p>
          </div>
          <div class="mindset-img-frame">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80"
              alt="Engineering Workstation"
              class="mindset-img"
            />
          </div>
        </div>

        <!-- Box 5: Motto Quote Card -->
        <div class="bento-card card-quote">
          <div class="quote-icon">
            <i class="fa-solid fa-quote-left"></i>
          </div>
          <p class="quote-text">
            “Build with purpose. Lead with clean architecture.”
          </p>
        </div>

        <!-- Box 6: Location Card -->
        <div class="bento-card card-location">
          <div class="location-glow"></div>
          <div class="location-content">
            <div class="location-header">
              <i class="fa-solid fa-location-dot emerald-icon"></i>
              <span class="location-label">Location</span>
            </div>
            <h3 class="city-name">Pune & Kolhapur, India</h3>
            <p class="geo-coords">18.5204° N, 73.8567° E</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-bento-section {
      position: relative;
      z-index: 10;
      max-width: 1200px;
      margin: 0 auto;
      padding: 7rem 1.5rem 5rem;
    }

    .bento-container {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 1.25rem;
      align-items: start;

      @media (min-width: 768px) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
      }
    }

    /* Card 1: Main Title */
    .card-title {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;

      @media (min-width: 768px) {
        grid-column: span 4 / span 4;
        grid-row: span 1 / span 1;
        min-height: 240px;
      }

      .watermark-bg {
        pointer-events: none;
        user-select: none;
        position: absolute;
        right: -1rem;
        bottom: -3rem;
        font-size: 10rem;
        font-weight: 900;
        line-height: 1;
        color: rgba(255, 255, 255, 0.03);
      }

      .card-inner {
        position: relative;
        z-index: 10;
      }

      .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.25em;
        color: #34d399;
        font-weight: 900;
        margin-bottom: 1rem;

        .pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: #34d399;
          animation: pulse 1.5s infinite;
        }
      }

      .main-title {
        font-size: 2.75rem;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: -0.04em;
        line-height: 0.95;

        .highlight-name {
          color: #a1a1aa;
        }
      }

      .gradient-divider {
        margin-top: 1.5rem;
        height: 1px;
        width: 100%;
        background: linear-gradient(90deg, rgba(16, 185, 129, 0.7) 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%);
      }
    }

    /* Card 2: Portrait */
    .card-portrait {
      height: 340px;
      position: relative;

      @media (min-width: 768px) {
        grid-column: span 4 / span 4;
        grid-row: span 1 / span 1;
        height: 550px;
      }

      .portrait-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      &:hover .portrait-img {
        transform: scale(1.03);
      }

      .portrait-vignette {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, transparent 60%);
        pointer-events: none;
      }
    }

    /* Card 3: Craft */
    .card-craft {
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      @media (min-width: 768px) {
        grid-column: span 4 / span 4;
        grid-row: span 1 / span 1;
        min-height: 550px;
      }

      .card-heading {
        font-size: 1.25rem;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: -0.02em;
        margin-bottom: 1rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .emerald-icon {
        color: #34d399;
      }

      .craft-desc {
        color: #9ca3af;
        font-size: 0.925rem;
        line-height: 1.65;
        margin-bottom: 1.5rem;

        .white-text {
          color: #ffffff;
          font-weight: 600;
        }
      }

      .craft-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 0.625rem;

        .tech-pill {
          padding: 0.5rem 1rem;
          border-radius: 0.75rem;
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #d4d4d8;
        }
      }
    }

    /* Card 4: Mindset */
    .card-mindset {
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 1.5rem;

      @media (min-width: 768px) {
        grid-column: span 4 / span 4;
        grid-row: span 1 / span 1;
        margin-top: -260px;
      }

      .mindset-desc {
        color: #9ca3af;
        font-size: 0.9rem;
        line-height: 1.6;

        .italic-text {
          color: #ffffff;
          font-style: italic;
          font-weight: 600;
        }
      }

      .mindset-img-frame {
        border-radius: 1.5rem;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.1);

        .mindset-img {
          width: 100%;
          height: 220px;
          object-fit: cover;
        }
      }
    }

    /* Card 5: Quote Motto */
    .card-quote {
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      justify-content: center;

      @media (min-width: 768px) {
        grid-column: span 4 / span 4;
        grid-row: span 1 / span 1;
        min-height: 200px;
      }

      .quote-icon {
        width: 44px;
        height: 44px;
        border-radius: 9999px;
        background: rgba(16, 185, 129, 0.1);
        color: #34d399;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        margin-bottom: 1rem;
      }

      .quote-text {
        font-size: 1.4rem;
        font-weight: 900;
        line-height: 1.25;
        color: #ffffff;
      }
    }

    /* Card 6: Location */
    .card-location {
      padding: 2rem;
      position: relative;
      overflow: hidden;

      @media (min-width: 768px) {
        grid-column: span 4 / span 4;
        grid-row: span 1 / span 1;
        min-height: 200px;
      }

      .location-glow {
        position: absolute;
        top: -2rem;
        right: -2rem;
        width: 8rem;
        height: 8rem;
        background: rgba(16, 185, 129, 0.12);
        filter: blur(40px);
        border-radius: 9999px;
      }

      .location-content {
        position: relative;
        z-index: 10;
      }

      .location-header {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        margin-bottom: 1rem;

        .location-label {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.35em;
          color: #9ca3af;
        }
      }

      .city-name {
        font-size: 1.65rem;
        font-weight: 900;
        text-transform: uppercase;
        margin-bottom: 0.5rem;
      }

      .geo-coords {
        color: #9ca3af;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.2em;
      }
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.2); }
    }
  `]
})
export class HeroComponent {
  @Input() heroData: HeroSection | null = null;
}
