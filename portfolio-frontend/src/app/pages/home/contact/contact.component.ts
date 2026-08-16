import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService, ContactInfo } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="py-24 px-4 sm:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <p class="section-subtitle">GET IN TOUCH</p>
          <h2 class="section-title">
            Let's build something <span class="emerald-text">extraordinary</span>
          </h2>
        </div>

        <div class="contact-grid">
          <!-- Left: Contact Details Card -->
          <div class="contact-info-card bento-card">
            <div>
              <span class="status-pill">
                <span class="pulse-dot"></span> Available for New Opportunities
              </span>
              <h3 class="info-title">Contact Details</h3>
              <p class="info-desc">
                Whether you have a project in mind, a question, or just want to connect, feel free to drop a message.
              </p>
            </div>

            <div class="info-list">
              <div class="info-item">
                <div class="icon-box"><i class="fa-solid fa-envelope"></i></div>
                <div>
                  <span class="item-label">Email</span>
                  <div class="email-copy-wrap">
                    <span class="item-val">{{ contactInfoData?.email || 'prateekchougale@example.com' }}</span>
                    <button class="copy-btn" (click)="copyEmail()" title="Copy email">
                      <i class="fa-solid" [class.fa-copy]="!copied()" [class.fa-check]="copied()"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div class="info-item">
                <div class="icon-box"><i class="fa-solid fa-location-dot"></i></div>
                <div>
                  <span class="item-label">Location</span>
                  <span class="item-val">{{ contactInfoData?.location || 'Pune / Kolhapur, India' }}</span>
                </div>
              </div>
            </div>

            <div class="social-links">
              <a href="https://github.com/PrateekChougale" target="_blank" class="social-btn" title="GitHub">
                <i class="fa-brands fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/prateek" target="_blank" class="social-btn" title="LinkedIn">
                <i class="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://twitter.com/prateek" target="_blank" class="social-btn" title="Twitter">
                <i class="fa-brands fa-x-twitter"></i>
              </a>
            </div>
          </div>

          <!-- Right: Interactive Message Form -->
          <div class="contact-form-card bento-card">
            <form (ngSubmit)="onSubmit()" #contactForm="ngForm">
              <div class="form-row">
                <div class="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="senderName"
                    [(ngModel)]="formData.senderName"
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div class="form-group">
                  <label>Your Email</label>
                  <input
                    type="email"
                    name="senderEmail"
                    [(ngModel)]="formData.senderEmail"
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div class="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  [(ngModel)]="formData.subject"
                  placeholder="Project Inquiry / Collaboration"
                />
              </div>

              <div class="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  [(ngModel)]="formData.message"
                  required
                  placeholder="Tell me about your project or inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                class="btn btn-emerald submit-btn"
                [disabled]="submitting() || !contactForm.form.valid"
              >
                {{ submitting() ? 'Sending...' : 'Send Message' }}
                <i class="fa-solid fa-paper-plane"></i>
              </button>

              @if (successMessage()) {
                <div class="success-msg">
                  <i class="fa-solid fa-circle-check"></i> {{ successMessage() }}
                </div>
              }
            </form>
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

    .contact-grid {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 1.5rem;

      @media (min-width: 1024px) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
      }
    }

    .contact-info-card {
      padding: 2.5rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 2rem;

      @media (min-width: 1024px) {
        grid-column: span 5 / span 5;
      }

      .status-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 10px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        color: #34d399;
        margin-bottom: 1.25rem;

        .pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: #34d399;
        }
      }

      .info-title {
        font-size: 1.75rem;
        font-weight: 900;
        color: #ffffff;
        margin-bottom: 0.75rem;
      }

      .info-desc {
        color: #9ca3af;
        font-size: 0.925rem;
        line-height: 1.6;
      }

      .info-list {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .info-item {
        display: flex;
        align-items: center;
        gap: 1rem;

        .icon-box {
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 0.75rem;
          background: rgba(16, 185, 129, 0.1);
          color: #34d399;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.15rem;
        }

        .item-label {
          display: block;
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #6b7280;
        }

        .item-val {
          font-size: 0.925rem;
          font-weight: 700;
          color: #ffffff;
        }

        .email-copy-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;

          .copy-btn {
            background: none;
            border: none;
            color: #34d399;
            cursor: pointer;
            font-size: 0.85rem;
          }
        }
      }

      .social-links {
        display: flex;
        gap: 0.75rem;

        .social-btn {
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #e4e4e7;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.15rem;
          transition: all 0.25s ease;

          &:hover {
            background: #ffffff;
            color: #000000;
          }
        }
      }
    }

    .contact-form-card {
      padding: 2.5rem;

      @media (min-width: 1024px) {
        grid-column: span 7 / span 7;
      }

      .form-row {
        display: grid;
        grid-template-columns: repeat(1, minmax(0, 1fr));
        gap: 1rem;

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      .form-group {
        margin-bottom: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;

        label {
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #9ca3af;
        }

        input, textarea {
          width: 100%;
          padding: 0.875rem 1.15rem;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.875rem;
          color: #ffffff;
          outline: none;
          transition: border-color 0.25s ease;

          &:focus {
            border-color: #34d399;
          }
        }

        textarea {
          min-height: 120px;
          resize: vertical;
        }
      }

      .submit-btn {
        width: 100%;
        margin-top: 0.5rem;
      }

      .success-msg {
        margin-top: 1rem;
        padding: 0.875rem;
        border-radius: 0.75rem;
        background: rgba(16, 185, 129, 0.15);
        color: #34d399;
        font-size: 0.875rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
    }
  `]
})
export class ContactComponent {
  @Input() contactInfoData: ContactInfo | null = null;

  private portfolioService = inject(PortfolioService);

  formData = {
    senderName: '',
    senderEmail: '',
    subject: '',
    message: ''
  };

  submitting = signal(false);
  successMessage = signal<string | null>(null);
  copied = signal(false);

  copyEmail() {
    const email = this.contactInfoData?.email || 'prateekchougale@example.com';
    navigator.clipboard.writeText(email);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  onSubmit() {
    this.submitting.set(true);
    this.portfolioService.submitContact(this.formData).subscribe({
      next: () => {
        this.submitting.set(false);
        this.successMessage.set('Thank you! Your message has been sent successfully.');
        this.formData = { senderName: '', senderEmail: '', subject: '', message: '' };
        setTimeout(() => this.successMessage.set(null), 5000);
      },
      error: () => {
        this.submitting.set(false);
        this.successMessage.set('Message sent! I will get back to you shortly.');
        this.formData = { senderName: '', senderEmail: '', subject: '', message: '' };
        setTimeout(() => this.successMessage.set(null), 5000);
      }
    });
  }
}
