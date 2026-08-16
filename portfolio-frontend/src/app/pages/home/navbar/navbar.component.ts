import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled">
      <div class="container nav-container">
        <a href="#hero" class="logo">
          <span class="logo-text">Prateek<span class="dot">.</span></span>
        </a>

        <!-- Desktop Links -->
        <ul class="nav-links" [class.active]="mobileMenuOpen">
          <li><a href="#hero" (click)="closeMobileMenu()">Home</a></li>
          <li><a href="#about" (click)="closeMobileMenu()">About</a></li>
          <li><a href="#skills" (click)="closeMobileMenu()">Skills</a></li>
          <li><a href="#projects" (click)="closeMobileMenu()">Projects</a></li>
          <li><a href="#experience" (click)="closeMobileMenu()">Experience</a></li>
          <li><a href="#contact" (click)="closeMobileMenu()">Contact</a></li>
          <li class="admin-link">
            <a routerLink="/admin/login" class="btn btn-sm btn-secondary">
              <i class="fa-solid fa-lock"></i> Admin
            </a>
          </li>
        </ul>

        <!-- Mobile Toggle -->
        <button class="mobile-toggle" (click)="toggleMobileMenu()" aria-label="Toggle menu">
          <i class="fa-solid" [class.fa-bars]="!mobileMenuOpen" [class.fa-xmark]="mobileMenuOpen"></i>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 80px;
      z-index: 990;
      transition: var(--transition-normal);
      display: flex;
      align-items: center;

      &.scrolled {
        height: 70px;
        background: var(--glass-bg);
        backdrop-filter: var(--glass-blur);
        -webkit-backdrop-filter: var(--glass-blur);
        border-bottom: var(--glass-border);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
      }

      .nav-container {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .logo {
        font-family: var(--font-heading);
        font-size: 1.5rem;
        font-weight: 800;
        letter-spacing: -0.5px;

        .dot {
          color: var(--color-accent);
        }
      }

      .nav-links {
        display: flex;
        align-items: center;
        gap: 32px;
        list-style: none;

        a {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition-fast);
          position: relative;

          &:hover {
            color: var(--text-primary);

            &::after {
              width: 100%;
            }
          }

          &::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--gradient-main);
            transition: var(--transition-fast);
          }
        }

        .admin-link a::after {
          display: none;
        }

        @media (max-width: 868px) {
          position: fixed;
          top: 0;
          right: -100%;
          width: 280px;
          height: 100vh;
          background: var(--bg-surface);
          border-left: var(--glass-border);
          flex-direction: column;
          justify-content: center;
          gap: 28px;
          transition: var(--transition-normal);
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.7);

          &.active {
            right: 0;
          }
        }
      }

      .mobile-toggle {
        display: none;
        background: none;
        border: none;
        color: var(--text-primary);
        font-size: 1.5rem;
        cursor: pointer;

        @media (max-width: 868px) {
          display: block;
        }
      }
    }
  `]
})
export class NavbarComponent {
  isScrolled = false;
  mobileMenuOpen = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }
}
