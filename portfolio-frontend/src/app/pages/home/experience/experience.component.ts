import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="py-20 px-4 sm:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <p class="section-subtitle">CAREER & MILESTONES</p>
          <h2 class="section-title">
            Experience <span class="emerald-text">& Education</span>
          </h2>
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button [class.active]="selectedType() === 'ALL'" (click)="setType('ALL')">All Timeline</button>
          <button [class.active]="selectedType() === 'WORK'" (click)="setType('WORK')">Work Experience</button>
          <button [class.active]="selectedType() === 'EDUCATION'" (click)="setType('EDUCATION')">Education</button>
        </div>

        <!-- Experience Cards List -->
        <div class="timeline-list">
          @for (item of filteredExperience(); track item.title) {
            <div class="timeline-card bento-card">
              <div class="card-top">
                <span class="type-badge" [class.work]="item.type === 'WORK'">
                  {{ item.type === 'WORK' ? 'Work Experience' : 'Education' }}
                </span>
                <span class="date-badge">
                  {{ formatDate(item.startDate) }} — {{ item.endDate ? formatDate(item.endDate) : 'Present' }}
                </span>
              </div>

              <h3 class="role-title">{{ item.title }}</h3>
              <div class="org-location">
                <span class="org-name"><i class="fa-solid fa-building"></i> {{ item.organization }}</span>
                <span class="loc-name"><i class="fa-solid fa-location-dot"></i> {{ item.location }}</span>
              </div>

              <p class="role-desc">{{ item.description }}</p>
            </div>
          }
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

    .timeline-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .timeline-card {
      padding: 2rem;
      border-radius: 2rem;
      background: rgba(17, 17, 17, 0.6);

      .card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1rem;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .type-badge {
        font-size: 10px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        padding: 0.35rem 0.85rem;
        border-radius: 9999px;
        background: rgba(168, 85, 247, 0.15);
        color: #a855f7;

        &.work {
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
        }
      }

      .date-badge {
        font-size: 11px;
        font-weight: 700;
        color: #6b7280;
      }

      .role-title {
        font-size: 1.5rem;
        font-weight: 900;
        color: #ffffff;
        margin-bottom: 0.5rem;
      }

      .org-location {
        display: flex;
        gap: 1.5rem;
        font-size: 0.85rem;
        color: #9ca3af;
        margin-bottom: 1rem;
        flex-wrap: wrap;

        i {
          color: #34d399;
          margin-right: 0.35rem;
        }
      }

      .role-desc {
        color: #9ca3af;
        font-size: 0.925rem;
        line-height: 1.65;
      }
    }
  `]
})
export class ExperienceComponent {
  @Input() experienceData: Experience[] = [];

  selectedType = signal<string>('ALL');

  filteredExperience = computed(() => {
    const type = this.selectedType();
    if (type === 'ALL') return this.experienceData;
    return this.experienceData.filter(e => e.type === type);
  });

  setType(t: string) {
    this.selectedType.set(t);
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return dateStr;
    }
  }
}
