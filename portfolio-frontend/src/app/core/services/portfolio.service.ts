import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface HeroSection {
  id?: number;
  greeting: string;
  name: string;
  titles: string; // JSON array string
  subtitle: string;
  cvUrl: string;
}

export interface AboutSection {
  id?: number;
  bio: string;
  imageUrl: string;
  yearsExp: number;
  projectsCount: number;
  clientsCount: number;
}

export interface Skill {
  id?: number;
  name: string;
  category: 'FRONTEND' | 'BACKEND' | 'TOOLS';
  icon: string;
  proficiency: number;
  displayOrder?: number;
}

export interface Project {
  id?: number;
  title: string;
  description: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  techTags: string; // JSON array string
  category: string;
  featured: boolean;
  displayOrder?: number;
}

export interface Experience {
  id?: number;
  type: 'WORK' | 'EDUCATION';
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate?: string;
  description: string;
  displayOrder?: number;
}

export interface Testimonial {
  id?: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl?: string;
  displayOrder?: number;
}

export interface ContactInfo {
  id?: number;
  email: string;
  phone: string;
  location: string;
  socialLinks: string; // JSON string
}

export interface ContactMessage {
  id?: number;
  senderName: string;
  senderEmail: string;
  subject?: string;
  message: string;
  isRead?: boolean;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/public`;

  // --- Static Fallbacks for GitHub Pages Deployment ---
  private defaultHero: HeroSection = {
    greeting: "Hello, I'm",
    name: "Prateek",
    titles: '["Full-Stack Developer", "Java Engineer", "Angular Specialist"]',
    subtitle: "I build exceptional digital experiences with modern web technologies.",
    cvUrl: "#"
  };

  private defaultAbout: AboutSection = {
    bio: "I'm a passionate full-stack developer with expertise in Java, Spring Boot, and Angular. I love creating elegant solutions to complex problems and building applications that make a difference.",
    imageUrl: "https://via.placeholder.com/400x400",
    yearsExp: 3,
    projectsCount: 15,
    clientsCount: 10
  };

  private defaultSkills: Skill[] = [
    { name: "Java", category: "BACKEND", icon: "fa-brands fa-java", proficiency: 90 },
    { name: "Spring Boot", category: "BACKEND", icon: "fa-solid fa-leaf", proficiency: 85 },
    { name: "MySQL", category: "BACKEND", icon: "fa-solid fa-database", proficiency: 80 },
    { name: "REST APIs", category: "BACKEND", icon: "fa-solid fa-network-wired", proficiency: 88 },
    { name: "Angular", category: "FRONTEND", icon: "fa-brands fa-angular", proficiency: 85 },
    { name: "TypeScript", category: "FRONTEND", icon: "fa-solid fa-code", proficiency: 82 },
    { name: "HTML/CSS", category: "FRONTEND", icon: "fa-brands fa-html5", proficiency: 90 },
    { name: "JavaScript", category: "FRONTEND", icon: "fa-brands fa-js", proficiency: 85 },
    { name: "Git", category: "TOOLS", icon: "fa-brands fa-git-alt", proficiency: 85 },
    { name: "Docker", category: "TOOLS", icon: "fa-brands fa-docker", proficiency: 70 },
    { name: "AWS", category: "TOOLS", icon: "fa-brands fa-aws", proficiency: 65 },
    { name: "Maven", category: "TOOLS", icon: "fa-solid fa-box", proficiency: 80 }
  ];

  private defaultProjects: Project[] = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce application with product management, shopping cart, and payment integration.",
      techTags: '["Spring Boot", "Angular", "MySQL", "Stripe"]',
      category: "WEB",
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=80",
      liveUrl: "#",
      githubUrl: "https://github.com/PrateekChougale"
    },
    {
      title: "Task Management System",
      description: "A collaborative project management tool with real-time updates, kanban boards, and team analytics.",
      techTags: '["Java", "Angular", "WebSocket", "PostgreSQL"]',
      category: "WEB",
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1540350153554-5b92ad0723c9?w=600&auto=format&fit=crop&q=80",
      liveUrl: "#",
      githubUrl: "https://github.com/PrateekChougale"
    },
    {
      title: "Weather Dashboard API",
      description: "A RESTful microservice providing weather data aggregation from multiple sources with caching.",
      techTags: '["Spring Boot", "Redis", "Docker", "REST"]',
      category: "API",
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80",
      liveUrl: "#",
      githubUrl: "https://github.com/PrateekChougale"
    }
  ];

  private defaultExperience: Experience[] = [
    {
      type: "WORK",
      title: "Full-Stack Developer",
      organization: "Tech Solutions Inc.",
      location: "Bangalore, India",
      startDate: "2023-06-01",
      description: "Building enterprise web applications using Java, Spring Boot, and Angular. Leading frontend architecture decisions and mentoring junior developers."
    },
    {
      type: "EDUCATION",
      title: "B.Tech in Computer Science",
      organization: "XYZ University",
      location: "India",
      startDate: "2019-08-01",
      endDate: "2023-05-01",
      description: "Graduated with honors. Focused on software engineering, data structures, and web technologies."
    }
  ];

  private defaultTestimonials: Testimonial[] = [
    {
      name: "John Doe",
      role: "Project Manager",
      company: "Tech Solutions Inc.",
      quote: "Prateek is an exceptional developer who consistently delivers high-quality code. His attention to detail and problem-solving skills are outstanding."
    },
    {
      name: "Jane Smith",
      role: "Senior Developer",
      company: "Digital Agency",
      quote: "Working with Prateek was a great experience. He quickly grasps complex requirements and translates them into elegant technical solutions."
    }
  ];

  private defaultContactInfo: ContactInfo = {
    email: "prateek@example.com",
    phone: "+91 9876543210",
    location: "Bangalore, India",
    socialLinks: '{"github": "https://github.com/PrateekChougale", "linkedin": "https://linkedin.com/in/prateek", "twitter": "https://twitter.com/prateek"}'
  };

  getHero(): Observable<HeroSection> {
    return this.http.get<HeroSection>(`${this.apiUrl}/hero`).pipe(
      catchError(() => of(this.defaultHero))
    );
  }

  getAbout(): Observable<AboutSection> {
    return this.http.get<AboutSection>(`${this.apiUrl}/about`).pipe(
      catchError(() => of(this.defaultAbout))
    );
  }

  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.apiUrl}/skills`).pipe(
      catchError(() => of(this.defaultSkills))
    );
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projects`).pipe(
      catchError(() => of(this.defaultProjects))
    );
  }

  getExperience(): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.apiUrl}/experience`).pipe(
      catchError(() => of(this.defaultExperience))
    );
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.apiUrl}/testimonials`).pipe(
      catchError(() => of(this.defaultTestimonials))
    );
  }

  getContactInfo(): Observable<ContactInfo> {
    return this.http.get<ContactInfo>(`${this.apiUrl}/contact-info`).pipe(
      catchError(() => of(this.defaultContactInfo))
    );
  }

  submitContact(message: ContactMessage): Observable<ContactMessage> {
    return this.http.post<ContactMessage>(`${this.apiUrl}/contact`, message).pipe(
      catchError(() => of({ ...message, id: Date.now() }))
    );
  }
}
