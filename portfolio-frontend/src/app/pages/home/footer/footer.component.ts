import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-left">
          <a href="#hero" class="footer-logo">Prateek<span class="dot">.</span></a>
          <p>© {{ currentYear }} Prateek. Designed & Built with Angular & Spring Boot.</p>
        </div>

        <div class="footer-right">
          <a href="#hero" class="back-top-btn" title="Back to top">
            <i class="fa-solid fa-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      padding: 40px 0;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-dark);

      .footer-container {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 20px;
      }

      .footer-logo {
        font-family: var(--font-heading);
        font-size: 1.4rem;
        font-weight: 800;

        .dot { color: var(--color-accent); }
      }

      p {
        color: var(--text-muted);
        font-size: 0.88rem;
        margin-top: 6px;
      }

      .back-top-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--border-subtle);
        color: var(--text-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: var(--transition-fast);

        &:hover {
          background: var(--gradient-main);
          border-color: transparent;
          transform: translateY(-4px);
        }
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
