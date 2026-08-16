import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="py-24 px-4 sm:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <p class="section-subtitle">PORTFOLIO</p>
          <h2 class="section-title">
            Featured <span class="emerald-text">projects</span>
          </h2>
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button [class.active]="selectedCategory() === 'ALL'" (click)="setCategory('ALL')">All</button>
          <button [class.active]="selectedCategory() === 'FEATURED'" (click)="setCategory('FEATURED')">Featured</button>
          <button [class.active]="selectedCategory() === 'WEB'" (click)="setCategory('WEB')">Full Stack</button>
          <button [class.active]="selectedCategory() === 'API'" (click)="setCategory('API')">APIs & Microservices</button>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
          @for (project of filteredProjects(); track project.title; let i = $index) {
            <button
              class="project-card group bento-card"
              (click)="openModal(project)"
            >
              <img
                [src]="project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80'"
                [alt]="project.title"
                class="card-img"
              />
              <div class="card-overlay"></div>
              <div class="card-content">
                <p class="card-num">0{{ i + 1 }} — {{ project.category || 'Engineering' }}</p>
                <h3 class="card-title">{{ project.title }}</h3>
              </div>
              <div class="arrow-badge">
                <i class="fa-solid fa-arrow-up-right"></i>
              </div>
            </button>
          }
        </div>
      </div>

      <!-- Project Details Modal -->
      <div *ngIf="activeModalProject" class="modal-backdrop" (click)="closeModal()">
        <div class="modal-card" (click)="$event.stopPropagation()">
          <button class="close-btn" (click)="closeModal()">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <div class="modal-header">
            <span class="modal-cat">{{ activeModalProject.category }}</span>
            <h3 class="modal-title">{{ activeModalProject.title }}</h3>
          </div>
          <p class="modal-desc">{{ activeModalProject.description }}</p>

          <div class="modal-tags">
            @for (tag of parseTags(activeModalProject.techTags); track tag) {
              <span class="modal-tag">{{ tag }}</span>
            }
          </div>

          <div class="modal-actions">
            @if (activeModalProject.liveUrl && activeModalProject.liveUrl !== '#') {
              <a [href]="activeModalProject.liveUrl" target="_blank" class="btn btn-emerald">
                Live Preview <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            }
            @if (activeModalProject.githubUrl) {
              <a [href]="activeModalProject.githubUrl" target="_blank" class="btn btn-secondary">
                GitHub Source <i class="fa-brands fa-github"></i>
              </a>
            }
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

    .emerald-text {
      color: #10b981;
    }

    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 0.75rem;
      margin-bottom: 3.5rem;
      flex-wrap: wrap;

      button {
        padding: 0.625rem 1.5rem;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #9ca3af;
        font-weight: 900;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        cursor: pointer;
        transition: all 0.25s ease;

        &:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }

        &.active {
          background: #ffffff;
          color: #000000;
          border-color: transparent;
        }
      }
    }

    .projects-grid {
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

    .project-card {
      position: relative;
      overflow: hidden;
      border-radius: 2rem;
      text-align: left;
      aspect-ratio: 4 / 5;
      border: none;
      background: rgba(14, 14, 18, 0.35);
      backdrop-filter: blur(24px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      cursor: pointer;
      width: 100%;

      .card-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      &:hover .card-img {
        transform: scale(1.08);
      }

      .card-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.3) 50%, transparent 100%);
      }

      .card-content {
        position: absolute;
        inset: 0;
        padding: 1.75rem;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        z-index: 10;
      }

      .card-num {
        font-size: 10px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.3em;
        color: #34d399;
        margin-bottom: 0.5rem;
      }

      .card-title {
        font-size: 1.35rem;
        font-weight: 900;
        color: #ffffff;
        line-height: 1.25;
      }

      .arrow-badge {
        position: absolute;
        top: 1.25rem;
        right: 1.25rem;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 9999px;
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(12px);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 10;
      }

      &:hover .arrow-badge {
        opacity: 1;
      }
    }

    /* Modal Styling */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(16px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }

    .modal-card {
      background: #121212;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 2rem;
      padding: 2.5rem;
      max-width: 550px;
      width: 100%;
      position: relative;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);

      .close-btn {
        position: absolute;
        top: 1.25rem;
        right: 1.25rem;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.1);
        border: none;
        color: #ffffff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .modal-cat {
        font-size: 10px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.3em;
        color: #34d399;
        margin-bottom: 0.5rem;
        display: block;
      }

      .modal-title {
        font-size: 1.75rem;
        font-weight: 900;
        color: #ffffff;
        margin-bottom: 1rem;
      }

      .modal-desc {
        color: #9ca3af;
        font-size: 0.95rem;
        line-height: 1.65;
        margin-bottom: 1.5rem;
      }

      .modal-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 2rem;

        .modal-tag {
          padding: 0.375rem 0.875rem;
          border-radius: 0.625rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 11px;
          color: #d4d4d8;
        }
      }

      .modal-actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }
    }
  `]
})
export class ProjectsComponent {
  @Input() projectsData: Project[] = [];

  private defaultProjects: Project[] = [
    {
      title: "E-Commerce Microservices Platform",
      description: "A full-featured enterprise e-commerce platform built with Spring Boot microservices, Angular, MySQL, and Stripe payments.",
      techTags: '["Spring Boot", "Angular", "MySQL", "Docker", "Stripe"]',
      category: "WEB",
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=80",
      liveUrl: "https://github.com/PrateekChougale",
      githubUrl: "https://github.com/PrateekChougale"
    },
    {
      title: "Collaborative Task Management System",
      description: "Real-time task and project management application with kanban boards, WebSockets, and team analytics.",
      techTags: '["Java", "Angular", "WebSocket", "PostgreSQL"]',
      category: "WEB",
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1540350153554-5b92ad0723c9?w=800&auto=format&fit=crop&q=80",
      liveUrl: "https://github.com/PrateekChougale",
      githubUrl: "https://github.com/PrateekChougale"
    },
    {
      title: "RESTful Weather & Analytics API",
      description: "High-performance weather data aggregation service with Redis caching, Docker containerization, and rate limiting.",
      techTags: '["Spring Boot", "Redis", "Docker", "REST API"]',
      category: "API",
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80",
      liveUrl: "https://github.com/PrateekChougale",
      githubUrl: "https://github.com/PrateekChougale"
    }
  ];

  selectedCategory = signal<string>('ALL');
  activeModalProject: Project | null = null;

  filteredProjects = computed(() => {
    const list = (this.projectsData && this.projectsData.length > 0) ? this.projectsData : this.defaultProjects;
    const cat = this.selectedCategory();
    if (cat === 'ALL') return list;
    if (cat === 'FEATURED') return list.filter(p => p.featured);
    return list.filter(p => p.category === cat);
  });

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }

  openModal(project: Project) {
    this.activeModalProject = project;
  }

  closeModal() {
    this.activeModalProject = null;
  }

  parseTags(jsonTags: string): string[] {
    try {
      const parsed = JSON.parse(jsonTags);
      return Array.isArray(parsed) ? parsed : [jsonTags];
    } catch {
      return jsonTags ? jsonTags.split(',') : [];
    }
  }
}
