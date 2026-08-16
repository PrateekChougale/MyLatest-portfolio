import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../../core/services/portfolio.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="py-20 px-4 sm:px-6">
      <div class="skills-wrapper bento-card">
        <h2 class="skills-title">Technical Skills</h2>

        <div class="skills-grid">
          <!-- Category 1: Languages -->
          <div class="category-card">
            <h3 class="category-heading">Languages</h3>
            <div class="skills-badge-grid">
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-java"></i>
                </div>
                <span class="skill-name">Java</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-solid fa-code"></i>
                </div>
                <span class="skill-name">TypeScript</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-python"></i>
                </div>
                <span class="skill-name">Python</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-solid fa-database"></i>
                </div>
                <span class="skill-name">SQL</span>
              </div>
            </div>
          </div>

          <!-- Category 2: Backend & Cloud -->
          <div class="category-card">
            <h3 class="category-heading">Backend & Cloud</h3>
            <div class="skills-badge-grid">
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-solid fa-leaf"></i>
                </div>
                <span class="skill-name">Spring Boot</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-solid fa-network-wired"></i>
                </div>
                <span class="skill-name">REST APIs</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-docker"></i>
                </div>
                <span class="skill-name">Docker</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-aws"></i>
                </div>
                <span class="skill-name">AWS</span>
              </div>
            </div>
          </div>

          <!-- Category 3: Frontend & Frameworks -->
          <div class="category-card">
            <h3 class="category-heading">Frontend & UI</h3>
            <div class="skills-badge-grid">
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-angular"></i>
                </div>
                <span class="skill-name">Angular</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-js"></i>
                </div>
                <span class="skill-name">JavaScript</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-brands fa-html5"></i>
                </div>
                <span class="skill-name">HTML5/SCSS</span>
              </div>
              <div class="skill-badge group">
                <div class="icon-circle">
                  <i class="fa-solid fa-layer-group"></i>
                </div>
                <span class="skill-name">RxJS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      border-radius: 2.5rem;
      padding: 2.5rem;
      background: rgba(14, 14, 18, 0.35);
      backdrop-filter: blur(30px);
      border: 1px solid rgba(255, 255, 255, 0.12);

      @media (min-width: 640px) {
        padding: 3.5rem;
      }
    }

    .skills-title {
      font-size: 2rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #ffffff;
      margin-bottom: 2.5rem;

      @media (min-width: 768px) {
        font-size: 2.5rem;
      }
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 1.5rem;

      @media (min-width: 768px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .category-card {
      position: relative;
      border-radius: 2rem;
      padding: 1.75rem;
      background: rgba(18, 18, 22, 0.45);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      overflow: hidden;
    }

    .category-heading {
      font-size: 11px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.25em;
      color: #ffffff;
      margin-bottom: 1.5rem;
    }

    .skills-badge-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }

    .skill-badge {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      border-radius: 1rem;
      padding: 1.25rem 0.75rem;
      background: rgba(28, 28, 28, 0.4);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.08);
      transition: transform 0.25s ease, border-color 0.25s ease;

      &:hover {
        transform: translateY(-4px);
        border-color: rgba(52, 211, 153, 0.4);

        .icon-circle {
          border-color: rgba(52, 211, 153, 0.6);
          color: #34d399;
        }
      }

      .icon-circle {
        width: 3rem;
        height: 3rem;
        border-radius: 9999px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%);
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: #e4e4e7;
        transition: all 0.25s ease;
      }

      .skill-name {
        font-size: 11px;
        font-weight: 700;
        text-align: center;
        color: #9ca3af;
      }
    }
  `]
})
export class SkillsComponent {
  @Input() skillsData: Skill[] = [];
}
