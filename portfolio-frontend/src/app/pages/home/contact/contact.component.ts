import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactInfo, PortfolioService } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="section-padding contact-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Let's Connect</span>
          <h2 class="section-title">Get In <span class="gradient-text">Touch</span></h2>
          <p class="section-description">Have a project in mind, a question, or want to discuss opportunities? Drop me a line!</p>
        </div>

        <div class="contact-grid">
          <!-- Info Column -->
          <div class="contact-info-wrap">
            <div class="info-card glass-panel">
              <div class="icon"><i class="fa-solid fa-envelope"></i></div>
              <div>
                <h4>Email</h4>
                <p>{{ contactInfoData?.email || 'prateek@example.com' }}</p>
              </div>
            </div>

            <div class="info-card glass-panel">
              <div class="icon"><i class="fa-solid fa-phone"></i></div>
              <div>
                <h4>Phone</h4>
                <p>{{ contactInfoData?.phone || '+91 9876543210' }}</p>
              </div>
            </div>

            <div class="info-card glass-panel">
              <div class="icon"><i class="fa-solid fa-location-dot"></i></div>
              <div>
                <h4>Location</h4>
                <p>{{ contactInfoData?.location || 'Bangalore, India' }}</p>
              </div>
            </div>

            <!-- Social Media Strip -->
            <div class="social-strip">
              <a [href]="socials.github || '#'" target="_blank" class="social-link" title="GitHub">
                <i class="fa-brands fa-github"></i>
              </a>
              <a [href]="socials.linkedin || '#'" target="_blank" class="social-link" title="LinkedIn">
                <i class="fa-brands fa-linkedin-in"></i>
              </a>
              <a [href]="socials.twitter || '#'" target="_blank" class="social-link" title="Twitter">
                <i class="fa-brands fa-x-twitter"></i>
              </a>
            </div>
          </div>

          <!-- Form Column -->
          <div class="contact-form-wrap glass-panel">
            @if (submittedSuccess) {
              <div class="success-alert">
                <i class="fa-solid fa-circle-check"></i>
                <h3>Thank you!</h3>
                <p>Your message has been sent successfully. I'll get back to you soon.</p>
                <button class="btn btn-sm btn-secondary" (click)="resetForm()">Send Another</button>
              </div>
            } @else {
              <form (ngSubmit)="sendForm()" #contactForm="ngForm">
                <div class="form-group">
                  <label for="senderName">Name *</label>
                  <input type="text" id="senderName" name="senderName" [(ngModel)]="formData.senderName" required placeholder="John Doe" />
                </div>

                <div class="form-group">
                  <label for="senderEmail">Email *</label>
                  <input type="email" id="senderEmail" name="senderEmail" [(ngModel)]="formData.senderEmail" required placeholder="john@example.com" />
                </div>

                <div class="form-group">
                  <label for="subject">Subject</label>
                  <input type="text" id="subject" name="subject" [(ngModel)]="formData.subject" placeholder="Project Opportunity" />
                </div>

                <div class="form-group">
                  <label for="message">Message *</label>
                  <textarea id="message" name="message" [(ngModel)]="formData.message" required placeholder="Hello Prateek, I'd like to discuss..."></textarea>
                </div>

                @if (errorMessage) {
                  <div class="error-msg"><i class="fa-solid fa-triangle-exclamation"></i> {{ errorMessage }}</div>
                }

                <button type="submit" class="btn btn-primary" [disabled]="isSubmitting || !contactForm.valid">
                  @if (isSubmitting) {
                    <i class="fa-solid fa-spinner fa-spin"></i> Sending...
                  } @else {
                    Send Message <i class="fa-solid fa-paper-plane"></i>
                  }
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      position: relative;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.4fr;
      gap: 40px;

      @media (max-width: 868px) {
        grid-template-columns: 1fr;
      }
    }

    .contact-info-wrap {
      display: flex;
      flex-direction: column;
      gap: 20px;

      .info-card {
        padding: 24px;
        display: flex;
        align-items: center;
        gap: 20px;

        .icon {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: rgba(99, 102, 241, 0.15);
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
        }

        h4 {
          font-size: 1rem;
          margin-bottom: 2px;
        }

        p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin: 0;
        }
      }

      .social-strip {
        display: flex;
        gap: 14px;
        margin-top: 10px;

        .social-link {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          transition: var(--transition-fast);

          &:hover {
            background: var(--gradient-main);
            border-color: transparent;
            transform: translateY(-4px);
            box-shadow: 0 8px 20px var(--color-primary-glow);
          }
        }
      }
    }

    .contact-form-wrap {
      padding: 40px;

      @media (max-width: 480px) {
        padding: 24px;
      }

      form {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .error-msg {
        color: #ef4444;
        font-size: 0.88rem;
      }

      .success-alert {
        text-align: center;
        padding: 40px 20px;

        i {
          font-size: 3rem;
          color: #10b981;
          margin-bottom: 16px;
        }

        h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
        }

        p {
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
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

  isSubmitting = false;
  submittedSuccess = false;
  errorMessage = '';

  get socials(): { github?: string; linkedin?: string; twitter?: string } {
    if (!this.contactInfoData?.socialLinks) return {};
    try {
      return JSON.parse(this.contactInfoData.socialLinks);
    } catch {
      return {};
    }
  }

  sendForm() {
    if (!this.formData.senderName || !this.formData.senderEmail || !this.formData.message) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    this.portfolioService.submitContact(this.formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submittedSuccess = true;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = 'Failed to send message. Please try again or email directly.';
      }
    });
  }

  resetForm() {
    this.submittedSuccess = false;
    this.formData = { senderName: '', senderEmail: '', subject: '', message: '' };
  }
}
