import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-availability',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="availability" class="py-20 px-4 sm:px-6">
      <div class="availability-wrapper">
        <div class="mb-8">
          <p class="section-subtitle">SCHEDULE</p>
          <h2 class="section-title">Availability</h2>
        </div>

        <div class="availability-card">
          <div class="card-header">
            <div>
              <h3 class="card-headline">Have a project in mind?</h3>
              <p class="card-subline">Feel free to reach out — book a 30-min strategy call.</p>
            </div>
            <div class="open-badge">
              <span class="pulse-dot"></span>
              <span>Open for meetings</span>
            </div>
          </div>

          <div class="booking-widget">
            <div class="widget-top">
              <div class="widget-time">
                <h4 class="month-title">August 2026</h4>
                <span class="call-badge">30 min call</span>
              </div>
              <a href="#contact" class="btn btn-emerald">
                Book a Call <i class="fa-solid fa-calendar-check"></i>
              </a>
            </div>
            <p class="timezone-info">
              <i class="fa-solid fa-earth-asia"></i> Time Zone: IST (UTC+5:30) — Flexible for US/EU overlap
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .availability-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      border-radius: 2.5rem;
      padding: 2.5rem;
      background: rgba(22, 22, 22, 0.6);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.08);

      @media (min-width: 640px) {
        padding: 3.5rem;
      }
    }

    .section-subtitle {
      font-size: 10px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5em;
      color: #6b7280;
      margin-bottom: 0.5rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 900;
      color: #ffffff;
    }

    .availability-card {
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 1.75rem;
      padding: 2rem;

      @media (min-width: 640px) {
        padding: 2.5rem;
      }
    }

    .card-header {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      justify-content: space-between;
      margin-bottom: 2rem;

      @media (min-width: 640px) {
        flex-direction: row;
        align-items: center;
      }
    }

    .card-headline {
      font-size: 1.5rem;
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .card-subline {
      font-size: 0.875rem;
      color: #9ca3af;
    }

    .open-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: #9ca3af;

      .pulse-dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: #10b981;
        animation: pulse 1.5s infinite;
      }
    }

    .booking-widget {
      background: rgba(18, 18, 18, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 1.25rem;
      padding: 1.5rem;
    }

    .widget-top {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      justify-content: space-between;
      margin-bottom: 1.25rem;

      @media (min-width: 640px) {
        flex-direction: row;
        align-items: center;
      }
    }

    .month-title {
      font-size: 1.15rem;
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .call-badge {
      font-size: 11px;
      font-weight: 700;
      color: #9ca3af;
    }

    .timezone-info {
      font-size: 0.8rem;
      color: #6b7280;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
  `]
})
export class AvailabilityComponent {}
