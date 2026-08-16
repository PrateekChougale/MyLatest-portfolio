import { Component, OnInit, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PortfolioService,
  HeroSection,
  AboutSection,
  Skill,
  Project,
  Experience,
  Testimonial,
  ContactInfo
} from '../../core/services/portfolio.service';
import { VisitorService } from '../../core/services/visitor.service';

import { IntroCanvasComponent } from './intro-canvas/intro-canvas.component';
import { RibbonCanvasComponent } from './ribbon-canvas/ribbon-canvas.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { ProjectsComponent } from './projects/projects.component';
import { SkillsComponent } from './skills/skills.component';
import { ServicesComponent } from './services/services.component';
import { AvailabilityComponent } from './availability/availability.component';
import { ExperienceComponent } from './experience/experience.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { VisitorPopupComponent } from '../../shared/components/visitor-popup/visitor-popup.component';
import { ChatbotWidgetComponent } from '../../shared/components/chatbot-widget/chatbot-widget.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IntroCanvasComponent,
    RibbonCanvasComponent,
    NavbarComponent,
    HeroComponent,
    ProjectsComponent,
    SkillsComponent,
    ServicesComponent,
    AvailabilityComponent,
    ExperienceComponent,
    ContactComponent,
    FooterComponent,
    VisitorPopupComponent,
    ChatbotWidgetComponent
  ],
  template: `
    <!-- Interactive Particle Splash Intro & Starfield Backdrop -->
    <app-intro-canvas />

    <!-- 3D Interactive Mouse-Follow Light Ribbon Canvas (from aelradi.engineer recording) -->
    <app-ribbon-canvas />

    <!-- Visitor Gate Popup -->
    <app-visitor-popup />

    <!-- Floating Pill Header Navigation -->
    <app-navbar />

    <!-- Main Portfolio Bento Layout Sections -->
    <main class="relative z-10">
      <app-hero [heroData]="heroData()" />
      <app-projects [projectsData]="projectsData()" />
      <app-skills [skillsData]="skillsData()" />
      <app-services />
      <app-availability />
      <app-experience [experienceData]="experienceData()" />
      <app-contact [contactInfoData]="contactInfoData()" />
    </main>

    <!-- Footer -->
    <app-footer />

    <!-- Floating AI Chatbot -->
    <app-chatbot-widget />
  `
})
export class HomeComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  private visitorService = inject(VisitorService);

  heroData = signal<HeroSection | null>(null);
  aboutData = signal<AboutSection | null>(null);
  skillsData = signal<Skill[]>([]);
  projectsData = signal<Project[]>([]);
  experienceData = signal<Experience[]>([]);
  testimonialsData = signal<Testimonial[]>([]);
  contactInfoData = signal<ContactInfo | null>(null);

  @HostListener('mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    const cards = document.querySelectorAll(
      '.bento-card, .project-card, .category-card, .service-card, .timeline-card, .contact-info-card, .contact-form-card, .availability-card, .skills-wrapper'
    );
    cards.forEach((card: any) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  }

  ngOnInit() {
    // Initialize visitor tracking
    this.visitorService.initVisitorSession();

    // Fetch portfolio data from backend REST API with built-in fallbacks
    this.portfolioService.getHero().subscribe({
      next: data => this.heroData.set(data),
      error: err => console.log('Hero endpoint offline or empty', err)
    });

    this.portfolioService.getAbout().subscribe({
      next: data => this.aboutData.set(data),
      error: err => console.log('About endpoint offline or empty', err)
    });

    this.portfolioService.getSkills().subscribe({
      next: data => this.skillsData.set(data || []),
      error: err => console.log('Skills endpoint offline or empty', err)
    });

    this.portfolioService.getProjects().subscribe({
      next: data => this.projectsData.set(data || []),
      error: err => console.log('Projects endpoint offline or empty', err)
    });

    this.portfolioService.getExperience().subscribe({
      next: data => this.experienceData.set(data || []),
      error: err => console.log('Experience endpoint offline or empty', err)
    });

    this.portfolioService.getTestimonials().subscribe({
      next: data => this.testimonialsData.set(data || []),
      error: err => console.log('Testimonials endpoint offline or empty', err)
    });

    this.portfolioService.getContactInfo().subscribe({
      next: data => this.contactInfoData.set(data),
      error: err => console.log('Contact info endpoint offline or empty', err)
    });
  }
}
