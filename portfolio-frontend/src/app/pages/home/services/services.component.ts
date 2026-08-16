import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="services" class="py-20 px-4 sm:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <p class="section-subtitle">WHAT I OFFER</p>
          <h2 class="section-title">Services</h2>
        </div>

        <div class="services-grid">
          <div *ngFor="let service of services" class="service-card group bento-card">
            <div class="card-left">
              <div class="service-icon-box">
                <i [class]="service.icon"></i>
              </div>
              <h3 class="service-title">{{ service.title }}</h3>
            </div>
            <i class="fa-solid fa-arrow-up-right arrow-icon"></i>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .section-subtitle {
      font-size: 10px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5em;
      color: #6b7280;
      margin-bottom: 0.75rem;
    }

    .section-title {
      font-size: 2.75rem;
      font-weight: 900;
      color: #ffffff;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 1.25rem;

      @media (min-width: 640px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @media (min-width: 1024px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .service-card {
      border-radius: 2rem;
      padding: 1.75rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background: rgba(14, 14, 18, 0.35);
      backdrop-filter: blur(30px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      transition: transform 0.25s ease, border-color 0.25s ease;
      cursor: pointer;

      &:hover {
        transform: translateY(-4px);
        border-color: rgba(52, 211, 153, 0.45);

        .arrow-icon {
          opacity: 1;
        }
      }

      .card-left {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      .service-icon-box {
        width: 3rem;
        height: 3rem;
        flex-shrink: 0;
        border-radius: 1rem;
        background: rgba(16, 185, 129, 0.1);
        color: #34d399;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
      }

      .service-title {
        font-size: 1rem;
        font-weight: 900;
        line-height: 1.35;
        color: #ffffff;
      }

      .arrow-icon {
        flex-shrink: 0;
        color: #34d399;
        font-size: 0.9rem;
        opacity: 0;
        transition: opacity 0.25s ease;
      }
    }
  `]
})
export class ServicesComponent {
  services = [
    { title: 'Websites & Full-Stack Apps', icon: 'fa-solid fa-globe' },
    { title: 'Backend Microservices & APIs', icon: 'fa-solid fa-server' },
    { title: 'Database Design & Optimization', icon: 'fa-solid fa-database' },
    { title: 'Cloud & DevOps Deployment', icon: 'fa-solid fa-cloud' },
    { title: 'System Architecture', icon: 'fa-solid fa-sitemap' },
    { title: 'Custom Software Solutions', icon: 'fa-solid fa-laptop-code' }
  ];
}
