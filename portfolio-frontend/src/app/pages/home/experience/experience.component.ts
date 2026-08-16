import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="section-padding experience-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Career Journey</span>
          <h2 class="section-title">Experience & <span class="gradient-text">Education</span></h2>
          <p class="section-description">My professional background, positions held, and academic credentials.</p>
        </div>

        <!-- Filter Toggle -->
        <div class="filter-tabs">
          <button [class.active]="selectedType() === 'WORK'" (click)="setType('WORK')">
            <i class="fa-solid fa-briefcase"></i> Work Experience
          </button>
          <button [class.active]="selectedType() === 'EDUCATION'" (click)="setType('EDUCATION')">
            <i class="fa-solid fa-graduation-cap"></i> Education
          </button>
        </div>

        <!-- Timeline -->
        <div class="timeline">
          @for (item of filteredExperience(); track item.title) {
            <div class="timeline-item">
              <div class="timeline-dot"><i class="fa-solid fa-circle"></i></div>
              <div class="timeline-content glass-panel">
                <span class="duration">
                  <i class="fa-regular fa-calendar"></i>
                  {{ item.startDate | date:'MMM yyyy' }} - {{ item.endDate ? (item.endDate | date:'MMM yyyy') : 'Present' }}
                </span>
                <h3 class="role">{{ item.title }}</h3>
                <h4 class="org"><i class="fa-solid fa-building"></i> {{ item.organization }} <span class="loc" *ngIf="item.location">• {{ item.location }}</span></h4>
                <p class="desc">{{ item.description }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .experience-section {
      position: relative;
    }

    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-bottom: 60px;

      button {
        padding: 12px 28px;
        border-radius: 30px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--border-subtle);
        color: var(--text-secondary);
        font-weight: 600;
        font-size: 0.95rem;
        cursor: pointer;
        transition: var(--transition-fast);
        display: flex;
        align-items: center;
        gap: 8px;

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

    .timeline {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
      padding-left: 30px;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 8px;
        width: 2px;
        background: var(--gradient-main);
      }

      .timeline-item {
        position: relative;
        margin-bottom: 40px;

        .timeline-dot {
          position: absolute;
          left: -30px;
          top: 20px;
          transform: translateX(-50%);
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--bg-dark);
          border: 3px solid var(--color-primary);
          color: var(--color-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.5rem;
        }

        .timeline-content {
          padding: 28px;
          transition: var(--transition-normal);

          &:hover {
            transform: translateX(6px);
            border-color: var(--color-primary);
          }

          .duration {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--color-accent);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 10px;
          }

          .role {
            font-size: 1.3rem;
            margin-bottom: 6px;
          }

          .org {
            font-size: 0.95rem;
            color: var(--text-secondary);
            font-weight: 500;
            margin-bottom: 14px;
            display: flex;
            align-items: center;
            gap: 6px;

            .loc {
              color: var(--text-muted);
            }
          }

          .desc {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.6;
          }
        }
      }
    }
  `]
})
export class ExperienceComponent {
  @Input() experienceData: Experience[] = [];

  selectedType = signal<'WORK' | 'EDUCATION'>('WORK');

  filteredExperience = computed(() => {
    return this.experienceData.filter(e => e.type === this.selectedType());
  });

  setType(type: 'WORK' | 'EDUCATION') {
    this.selectedType.set(type);
  }
}
