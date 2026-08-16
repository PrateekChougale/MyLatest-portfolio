import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer-wrap">
      <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="copyright">
          © {{ currentYear }} Prateek Chougale. Crafted with Angular & Java Spring Boot.
        </p>

        <div class="footer-links">
          <a href="#home">Back to top <i class="fa-solid fa-arrow-up"></i></a>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer-wrap {
      padding: 3rem 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(10, 10, 10, 0.95);

      .copyright {
        font-size: 0.85rem;
        color: #6b7280;
      }

      .footer-links {
        a {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #9ca3af;
          transition: color 0.2s ease;

          &:hover {
            color: #ffffff;
          }
        }
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
