import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Testimonial } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (testimonialsData && testimonialsData.length > 0) {
      <section id="testimonials" class="section-padding testimonials-section">
        <div class="container">
          <div class="section-header">
            <span class="section-subtitle">Endorsements</span>
            <h2 class="section-title">Client <span class="gradient-text">Testimonials</span></h2>
            <p class="section-description">What colleagues and clients have to say about working with me.</p>
          </div>

          <div class="testimonials-slider">
            <div class="testimonial-card glass-panel">
              <div class="quote-icon"><i class="fa-solid fa-quote-right"></i></div>

              <p class="quote-text">"{{ currentItem.quote }}"</p>

              <div class="author-info">
                <div class="author-details">
                  <h4>{{ currentItem.name }}</h4>
                  <p>{{ currentItem.role }} • {{ currentItem.company }}</p>
                </div>
              </div>

              <!-- Slider Navigation Controls -->
              <div class="slider-controls">
                <button (click)="prev()" [disabled]="testimonialsData.length <= 1" aria-label="Previous">
                  <i class="fa-solid fa-chevron-left"></i>
                </button>
                <span class="slide-num">{{ activeIndex() + 1 }} / {{ testimonialsData.length }}</span>
                <button (click)="next()" [disabled]="testimonialsData.length <= 1" aria-label="Next">
                  <i class="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    }
  `,
  styles: [`
    .testimonials-section {
      position: relative;
    }

    .testimonials-slider {
      max-width: 750px;
      margin: 0 auto;
    }

    .testimonial-card {
      padding: 50px 40px;
      text-align: center;
      position: relative;

      .quote-icon {
        font-size: 2.5rem;
        color: var(--color-primary);
        opacity: 0.3;
        margin-bottom: 20px;
      }

      .quote-text {
        font-size: 1.2rem;
        line-height: 1.7;
        color: var(--text-primary);
        font-style: italic;
        margin-bottom: 30px;
      }

      .author-info {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
        margin-bottom: 30px;

        .author-details {
          h4 {
            font-size: 1.1rem;
            margin: 0 0 2px 0;
          }
          p {
            font-size: 0.85rem;
            color: var(--text-secondary);
            margin: 0;
          }
        }
      }

      .slider-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;

        button {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          cursor: pointer;
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;

          &:hover:not(:disabled) {
            background: var(--gradient-main);
            border-color: transparent;
          }

          &:disabled {
            opacity: 0.3;
            cursor: not-allowed;
          }
        }

        .slide-num {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }
      }
    }
  `]
})
export class TestimonialsComponent {
  @Input() testimonialsData: Testimonial[] = [];

  activeIndex = signal<number>(0);

  get currentItem(): Testimonial {
    if (!this.testimonialsData || this.testimonialsData.length === 0) {
      return { name: '', role: '', company: '', quote: '' };
    }
    return this.testimonialsData[this.activeIndex()];
  }

  next() {
    this.activeIndex.update(idx => (idx + 1) % this.testimonialsData.length);
  }

  prev() {
    this.activeIndex.update(idx => (idx - 1 + this.testimonialsData.length) % this.testimonialsData.length);
  }
}
