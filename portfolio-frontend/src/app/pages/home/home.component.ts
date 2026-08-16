import { Component, OnInit, inject, signal } from '@angular/core';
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

import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { SkillsComponent } from './skills/skills.component';
import { ProjectsComponent } from './projects/projects.component';
import { ExperienceComponent } from './experience/experience.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { VisitorPopupComponent } from '../../shared/components/visitor-popup/visitor-popup.component';
import { ChatbotWidgetComponent } from '../../shared/components/chatbot-widget/chatbot-widget.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    TestimonialsComponent,
    ContactComponent,
    FooterComponent,
    VisitorPopupComponent,
    ChatbotWidgetComponent
  ],
  template: `
    <!-- Visitor Gate Popup -->
    <app-visitor-popup />

    <!-- Navigation Header -->
    <app-navbar />

    <!-- Main Portfolio Sections -->
    <main>
      <app-hero [heroData]="heroData()" />
      <app-about [aboutData]="aboutData()" />
      <app-skills [skillsData]="skillsData()" />
      <app-projects [projectsData]="projectsData()" />
      <app-experience [experienceData]="experienceData()" />
      <app-testimonials [testimonialsData]="testimonialsData()" />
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

  ngOnInit() {
    // Initialize visitor tracking
    this.visitorService.initVisitorSession();

    // Fetch portfolio data from backend REST API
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
