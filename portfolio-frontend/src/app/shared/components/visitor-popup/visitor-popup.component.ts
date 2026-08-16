import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VisitorService } from '../../../core/services/visitor.service';

@Component({
  selector: 'app-visitor-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (visitorService.showPopup()) {
      <div class="visitor-overlay">
        <div class="visitor-card glass-panel">
          <div class="card-header">
            <div class="badge"><i class="fa-solid fa-sparkles"></i> Welcome</div>
            <h2>Welcome to my Portfolio!</h2>
            <p>Please introduce yourself to explore my work and experience.</p>
          </div>

          <form (ngSubmit)="onSubmit()" #visitorForm="ngForm" class="visitor-form">
            <div class="form-group">
              <label for="visitorName"><i class="fa-solid fa-user"></i> Your Name *</label>
              <input
                type="text"
                id="visitorName"
                name="name"
                [(ngModel)]="name"
                required
                placeholder="e.g. Rahul Sharma"
                #nameInput="ngModel"
              />
            </div>

            <div class="form-group">
              <label for="visitorPhone"><i class="fa-solid fa-phone"></i> Mobile Number *</label>
              <input
                type="tel"
                id="visitorPhone"
                name="phone"
                [(ngModel)]="phone"
                required
                placeholder="e.g. +91 9876543210"
                #phoneInput="ngModel"
              />
            </div>

            @if (errorMessage) {
              <div class="error-msg"><i class="fa-solid fa-circle-exclamation"></i> {{ errorMessage }}</div>
            }

            <button type="submit" class="btn btn-primary btn-block" [disabled]="isSubmitting || !visitorForm.valid">
              @if (isSubmitting) {
                <i class="fa-solid fa-circle-notch fa-spin"></i> Entering...
              } @else {
                Enter Portfolio <i class="fa-solid fa-arrow-right"></i>
              }
            </button>
          </form>

          <p class="privacy-note"><i class="fa-solid fa-shield-halved"></i> Your information is kept strictly private for visitor tracking.</p>
        </div>
      </div>
    }
  `,
  styles: [`
    .visitor-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(5, 5, 10, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.4s ease;
    }

    .visitor-card {
      max-width: 440px;
      width: 100%;
      padding: 40px 30px;
      background: rgba(17, 17, 24, 0.95);
      border: 1px solid rgba(99, 102, 241, 0.3);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(99, 102, 241, 0.2);
      border-radius: 20px;
      text-align: center;

      .card-header {
        margin-bottom: 24px;

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 20px;
          background: rgba(99, 102, 241, 0.15);
          color: var(--color-accent);
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 12px;
        }

        h2 {
          font-size: 1.75rem;
          margin-bottom: 8px;
        }

        p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
      }

      .visitor-form {
        text-align: left;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .btn-block {
        width: 100%;
        margin-top: 10px;
        padding: 14px;
        font-size: 1rem;
      }

      .error-msg {
        color: #f87171;
        font-size: 0.85rem;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .privacy-note {
        margin-top: 20px;
        font-size: 0.78rem;
        color: var(--text-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
  `]
})
export class VisitorPopupComponent {
  visitorService = inject(VisitorService);

  name = '';
  phone = '';
  isSubmitting = false;
  errorMessage = '';

  onSubmit() {
    if (!this.name.trim() || !this.phone.trim()) {
      this.errorMessage = 'Please enter both name and mobile number.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.visitorService.registerNewVisitor(this.name, this.phone).subscribe({
      next: () => {
        this.isSubmitting = false;
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Visitor registration error', err);
        // If backend connection fails, allow entry locally
        this.visitorService.showPopup.set(false);
      }
    });
  }
}
