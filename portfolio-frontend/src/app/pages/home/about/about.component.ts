import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutSection } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section-padding about-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Get to know me</span>
          <h2 class="section-title">About <span class="gradient-text">Me</span></h2>
          <p class="section-description">Passionate Software Developer focused on craft, performance, and clean code.</p>
        </div>

        <div class="about-grid">
          <div class="about-image-wrap">
            <div class="image-box glass-panel">
              <img [src]="aboutData?.imageUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'" alt="Prateek" />
              <div class="experience-badge glass-panel">
                <span class="num">{{ aboutData?.yearsExp || 3 }}+</span>
                <span class="lbl">Years of Experience</span>
              </div>
            </div>
          </div>

          <div class="about-content">
            <h3>I craft robust backend services & beautiful web interfaces.</h3>

            <p class="bio-text">
              {{ aboutData?.bio || "I'm a full-stack engineer with a strong foundation in backend development with Java & Spring Boot, combined with modern reactive frontends using Angular. I enjoy solving architectural challenges, writing clean scalable code, and building products that delight users." }}
            </p>

            <div class="stats-grid">
              <div class="stat-card glass-panel">
                <div class="icon"><i class="fa-solid fa-code-commit"></i></div>
                <div class="stat-info">
                  <h4>{{ aboutData?.projectsCount || 15 }}+</h4>
                  <p>Projects Completed</p>
                </div>
              </div>

              <div class="stat-card glass-panel">
                <div class="icon"><i class="fa-solid fa-users"></i></div>
                <div class="stat-info">
                  <h4>{{ aboutData?.clientsCount || 10 }}+</h4>
                  <p>Happy Clients</p>
                </div>
              </div>
            </div>

            <div class="about-actions">
              <a href="#contact" class="btn btn-primary">Hire Me <i class="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      position: relative;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 60px;
      align-items: center;

      @media (max-width: 968px) {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }

    .about-image-wrap {
      position: relative;

      .image-box {
        position: relative;
        border-radius: 24px;
        overflow: hidden;
        border: 1px solid var(--border-subtle);

        img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          display: block;
          filter: grayscale(20%);
          transition: var(--transition-normal);

          &:hover {
            filter: grayscale(0%);
            transform: scale(1.03);
          }
        }
      }

      .experience-badge {
        position: absolute;
        bottom: 20px;
        left: 20px;
        padding: 16px 24px;
        display: flex;
        align-items: center;
        gap: 12px;
        background: rgba(17, 17, 24, 0.9);

        .num {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-accent);
        }

        .lbl {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          line-height: 1.2;
        }
      }
    }

    .about-content {
      h3 {
        font-size: 1.8rem;
        margin-bottom: 20px;
        line-height: 1.3;
      }

      .bio-text {
        color: var(--text-secondary);
        font-size: 1.05rem;
        line-height: 1.8;
        margin-bottom: 30px;
      }

      .stats-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 30px;

        @media (max-width: 500px) {
          grid-template-columns: 1fr;
        }

        .stat-card {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;

          .icon {
            width: 46px;
            height: 46px;
            border-radius: 12px;
            background: rgba(99, 102, 241, 0.15);
            color: var(--color-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
          }

          .stat-info {
            h4 {
              font-size: 1.4rem;
              margin: 0;
            }
            p {
              font-size: 0.85rem;
              color: var(--text-muted);
              margin: 0;
            }
          }
        }
      }
    }
  `]
})
export class AboutComponent {
  @Input() aboutData: AboutSection | null = null;
}
