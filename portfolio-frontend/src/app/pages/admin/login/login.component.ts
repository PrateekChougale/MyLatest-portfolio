import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="login-wrapper">
      <div class="login-card glass-panel">
        <div class="card-header">
          <div class="lock-icon"><i class="fa-solid fa-user-shield"></i></div>
          <h2>Admin Login</h2>
          <p>Sign in to manage your portfolio details, visitors, and chat logs.</p>
        </div>

        <form (ngSubmit)="onLogin()" #loginForm="ngForm">
          <div class="form-group">
            <label for="username"><i class="fa-solid fa-user"></i> Username</label>
            <input
              type="text"
              id="username"
              name="username"
              [(ngModel)]="username"
              required
              placeholder="admin"
            />
          </div>

          <div class="form-group">
            <label for="password"><i class="fa-solid fa-key"></i> Password</label>
            <input
              type="password"
              id="password"
              name="password"
              [(ngModel)]="password"
              required
              placeholder="••••••••"
            />
          </div>

          @if (errorMessage) {
            <div class="error-msg"><i class="fa-solid fa-circle-exclamation"></i> {{ errorMessage }}</div>
          }

          <button type="submit" class="btn btn-primary btn-block" [disabled]="isLoading || !loginForm.valid">
            @if (isLoading) {
              <i class="fa-solid fa-spinner fa-spin"></i> Authenticating...
            } @else {
              Sign In <i class="fa-solid fa-right-to-bracket"></i>
            }
          </button>
        </form>

        <div class="back-home">
          <a routerLink="/"><i class="fa-solid fa-arrow-left"></i> Back to Public Portfolio</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: var(--bg-dark);
    }

    .login-card {
      max-width: 420px;
      width: 100%;
      padding: 40px 30px;
      border-radius: 20px;

      .card-header {
        text-align: center;
        margin-bottom: 28px;

        .lock-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(99, 102, 241, 0.15);
          color: var(--color-primary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          margin-bottom: 16px;
        }

        h2 {
          font-size: 1.8rem;
          margin-bottom: 8px;
        }

        p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
      }

      form {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .btn-block {
        width: 100%;
        margin-top: 10px;
        padding: 14px;
      }

      .error-msg {
        color: #ef4444;
        font-size: 0.85rem;
      }

      .back-home {
        text-align: center;
        margin-top: 24px;

        a {
          color: var(--text-muted);
          font-size: 0.88rem;
          transition: var(--transition-fast);

          &:hover {
            color: var(--color-accent);
          }
        }
      }
    }
  `]
})
export class AdminLoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = 'admin';
  password = 'admin123';
  isLoading = false;
  errorMessage = '';

  onLogin() {
    if (!this.username || !this.password) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/admin']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Invalid username or password. (Default: admin / admin123)';
      }
    });
  }
}
