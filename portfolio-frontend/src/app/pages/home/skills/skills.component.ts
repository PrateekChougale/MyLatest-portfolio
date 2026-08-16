import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section-padding skills-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">My Expertise</span>
          <h2 class="section-title">Skills & <span class="gradient-text">Technologies</span></h2>
          <p class="section-description">Languages, frameworks, and tools I work with to craft high-quality software.</p>
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button [class.active]="selectedCategory() === 'ALL'" (click)="setCategory('ALL')">All</button>
          <button [class.active]="selectedCategory() === 'BACKEND'" (click)="setCategory('BACKEND')">Backend</button>
          <button [class.active]="selectedCategory() === 'FRONTEND'" (click)="setCategory('FRONTEND')">Frontend</button>
          <button [class.active]="selectedCategory() === 'TOOLS'" (click)="setCategory('TOOLS')">Tools & DevOps</button>
        </div>

        <!-- Skills Grid -->
        <div class="skills-grid">
          @for (skill of filteredSkills(); track skill.name) {
            <div class="skill-card glass-panel">
              <div class="skill-head">
                <div class="skill-icon"><i class="fa-solid fa-code"></i></div>
                <div class="skill-title">
                  <h4>{{ skill.name }}</h4>
                  <span class="category-badge">{{ skill.category }}</span>
                </div>
                <span class="percent">{{ skill.proficiency }}%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="skill.proficiency"></div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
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

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }

    .skill-card {
      padding: 24px;
      transition: var(--transition-normal);

      &:hover {
        transform: translateY(-5px);
        border-color: var(--color-primary);
        box-shadow: 0 10px 30px rgba(99, 102, 241, 0.15);
      }

      .skill-head {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 16px;

        .skill-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(34, 211, 238, 0.12);
          color: var(--color-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .skill-title {
          flex: 1;

          h4 {
            font-size: 1.1rem;
            margin: 0 0 2px 0;
          }

          .category-badge {
            font-size: 0.72rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: 600;
          }
        }

        .percent {
          font-family: var(--font-heading);
          font-weight: 700;
          color: var(--color-accent);
          font-size: 1rem;
        }
      }

      .progress-bar {
        width: 100%;
        height: 6px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 3px;
        overflow: hidden;

        .progress-fill {
          height: 100%;
          background: var(--gradient-main);
          border-radius: 3px;
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
      }
    }
  `]
})
export class SkillsComponent {
  @Input() skillsData: Skill[] = [];

  selectedCategory = signal<string>('ALL');

  filteredSkills = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'ALL') return this.skillsData;
    return this.skillsData.filter(s => s.category === cat);
  });

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
  }
}
