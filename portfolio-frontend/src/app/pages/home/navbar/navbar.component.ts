import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Desktop Floating Navigation Pill -->
    <nav class="desktop-nav">
      <button
        *ngFor="let item of navItems"
        [class.active]="activeSection === item.id"
        (click)="scrollToSection(item.id)"
        class="nav-btn"
      >
        {{ item.label }}
      </button>

      <button
        class="theme-toggle-btn"
        (click)="toggleTheme()"
        [attr.aria-label]="isDarkMode() ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <i class="fa-solid" [class.fa-sun]="isDarkMode()" [class.fa-moon]="!isDarkMode()"></i>
      </button>
    </nav>

    <!-- Mobile Header Bar -->
    <nav class="mobile-header">
      <span class="mobile-brand">PC</span>
      <div class="mobile-actions">
        <button class="icon-btn" (click)="toggleTheme()" aria-label="Toggle theme">
          <i class="fa-solid" [class.fa-sun]="isDarkMode()" [class.fa-moon]="!isDarkMode()"></i>
        </button>
        <button class="icon-btn" (click)="toggleMobileMenu()" aria-label="Open menu">
          <i class="fa-solid" [class.fa-bars]="!mobileMenuOpen" [class.fa-xmark]="mobileMenuOpen"></i>
        </button>
      </div>
    </nav>

    <!-- Mobile Menu Drawer -->
    <div class="mobile-drawer" [class.open]="mobileMenuOpen">
      <button
        *ngFor="let item of navItems"
        (click)="scrollToSection(item.id); closeMobileMenu()"
        class="mobile-drawer-item"
        [class.active]="activeSection === item.id"
      >
        {{ item.label }}
      </button>
    </div>
  `,
  styles: [`
    .desktop-nav {
      display: none;
      position: fixed;
      top: 2rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 900;
      align-items: center;
      gap: 0.5rem;
      padding: 0.375rem 0.625rem;
      border-radius: 9999px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      background: rgba(18, 18, 18, 0.75);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(255, 255, 255, 0.08);

      @media (min-width: 768px) {
        display: flex;
      }
    }

    .nav-btn {
      padding: 0.625rem 1.25rem;
      font-size: 10px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      border-radius: 9999px;
      transition: all 0.25s ease;
      white-space: nowrap;
      background: transparent;
      border: none;
      color: #71717a;
      cursor: pointer;

      &:hover {
        color: #d4d4d8;
      }

      &.active {
        background: rgba(255, 255, 255, 0.12);
        color: #ffffff;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
      }
    }

    .theme-toggle-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: #ffffff;
      cursor: pointer;
      transition: background 0.2s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.2);
      }
    }

    .mobile-header {
      display: flex;
      position: fixed;
      top: 1rem;
      left: 1rem;
      right: 1rem;
      z-index: 900;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1.25rem;
      border-radius: 1.25rem;
      background: rgba(18, 18, 18, 0.85);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.08);

      @media (min-width: 768px) {
        display: none;
      }

      .mobile-brand {
        font-family: var(--font-heading);
        font-weight: 900;
        letter-spacing: 0.2em;
        color: #ffffff;
        font-size: 0.85rem;
      }

      .mobile-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .icon-btn {
        width: 36px;
        height: 36px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.1);
        border: none;
        color: #ffffff;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
    }

    .mobile-drawer {
      position: fixed;
      top: 4.5rem;
      left: 1rem;
      right: 1rem;
      z-index: 890;
      background: rgba(18, 18, 18, 0.95);
      backdrop-filter: blur(24px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 1.5rem;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      transform: translateY(-20px);
      opacity: 0;
      pointer-events: none;
      transition: all 0.3s ease;

      &.open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
      }

      .mobile-drawer-item {
        padding: 0.75rem 1rem;
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        color: #a1a1aa;
        background: transparent;
        border: none;
        text-align: left;
        border-radius: 0.75rem;

        &.active, &:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
      }
    }
  `]
})
export class NavbarComponent {
  navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'availability', label: 'Availability' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  activeSection = 'home';
  mobileMenuOpen = false;
  isDarkMode = signal<boolean>(true);

  @HostListener('window:scroll')
  onScroll() {
    const scrollPos = window.scrollY + 200;
    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          this.activeSection = item.id;
          break;
        }
      }
    }
  }

  scrollToSection(id: string) {
    this.activeSection = id;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  toggleTheme() {
    this.isDarkMode.update(v => !v);
    if (this.isDarkMode()) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }
}
