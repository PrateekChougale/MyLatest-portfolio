import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section-padding projects-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Portfolio</span>
          <h2 class="section-title">Featured <span class="gradient-text">Projects</span></h2>
          <p class="section-description">A collection of applications and web projects I've designed and engineered.</p>
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button [class.active]="selectedCategory() === 'ALL'" (click)="setCategory('ALL')">All</button>
          <button [class.active]="selectedCategory() === 'FEATURED'" (click)="setCategory('FEATURED')">Featured</button>
          <button [class.active]="selectedCategory() === 'WEB'" (click)="setCategory('WEB')">Web Apps</button>
          <button [class.active]="selectedCategory() === 'API'" (click)="setCategory('API')">APIs & Backend</button>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
          @for (project of filteredProjects(); track project.title) {
            <div class="project-card glass-panel">
              <div class="project-content">
                <div class="card-top">
                  <span class="cat-tag">{{ project.category }}</span>
                  @if (project.featured) {
                    <span class="featured-badge"><i class="fa-solid fa-star"></i> Featured</span>
                  }
                </div>

                <h3 class="project-title">{{ project.title }}</h3>
                <p class="project-desc">{{ project.description }}</p>

                <div class="tech-tags">
                  @for (tag of parseTags(project.techTags); track tag) {
                    <span class="tech-tag">{{ tag }}</span>
                  }
                </div>

                <div class="project-links">
                  @if (project.liveUrl) {
                    <a [href]="project.liveUrl" target="_blank" class="link-btn primary" title="Live Preview">
                      <i class="fa-solid fa-arrow-up-right-from-square"></i> Demo
                    </a>
                  }
                  @if (project.githubUrl) {
                    <a [href]="project.githubUrl" target="_blank" class="link-btn secondary" title="GitHub Code">
                      <i class="fa-brands fa-github"></i> Code
                    </a>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-section {
      position: relative;
    }

    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-bottom: 50px;
      flex-wrap: wrap;

      button {
        padding: 10px 24px;
        border-radius: 30px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--border-subtle);
        color: var(--text-secondary);
        font-weight: 600;
        font-size: 0.9rem;
        cursor: pointer;
        transition: var(--transition-fast);

        &:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
        }

        &.active {
          background: var(--gradient-main);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 4px 20px var(--color-primary-glow);
        }
      }
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 30px;

      @media (max-width: 480px) {
        grid-template-columns: 1fr;
      }
    }

    .project-card {
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: var(--transition-normal);

      &:hover {
        transform: translateY(-8px);
        border-color: var(--color-primary);
        box-shadow: 0 15px 40px rgba(99, 102, 241, 0.2);
      }

      .card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;

        .cat-tag {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--color-accent);
        }

        .featured-badge {
          font-size: 0.75rem;
          padding: 4px 10px;
          border-radius: 12px;
          background: rgba(168, 85, 247, 0.15);
          color: var(--color-purple);
          font-weight: 600;
        }
      }

      .project-title {
        font-size: 1.4rem;
        margin-bottom: 12px;
      }

      .project-desc {
        color: var(--text-secondary);
        font-size: 0.95rem;
        line-height: 1.6;
        margin-bottom: 20px;
      }

      .tech-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 24px;

        .tech-tag {
          padding: 4px 12px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.05);
          font-size: 0.8rem;
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
        }
      }

      .project-links {
        display: flex;
        gap: 12px;

        .link-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: var(--transition-fast);

          &.primary {
            background: rgba(99, 102, 241, 0.15);
            color: var(--color-primary);
            border: 1px solid rgba(99, 102, 241, 0.3);

            &:hover {
              background: var(--color-primary);
              color: #fff;
            }
          }

          &.secondary {
            background: rgba(255, 255, 255, 0.04);
            color: var(--text-secondary);
            border: 1px solid var(--border-subtle);

            &:hover {
              background: rgba(255, 255, 255, 0.1);
              color: var(--text-primary);
            }
          }
        }
      }
    }
  `]
})
export class ProjectsComponent {
  @Input() projectsData: Project[] = [];

  selectedCategory = signal<string>('ALL');

  filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'ALL') return this.projectsData;
    if (cat === 'FEATURED') return this.projectsData.filter(p => p.featured);
    return this.projectsData.filter(p => p.category === cat);
  });

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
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
