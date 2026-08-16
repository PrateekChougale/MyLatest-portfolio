import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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
  private apiUrl = 'http://localhost:8080/api/public';

  getHero(): Observable<HeroSection> {
    return this.http.get<HeroSection>(`${this.apiUrl}/hero`);
  }

  getAbout(): Observable<AboutSection> {
    return this.http.get<AboutSection>(`${this.apiUrl}/about`);
  }

  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.apiUrl}/skills`);
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projects`);
  }

  getExperience(): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.apiUrl}/experience`);
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.apiUrl}/testimonials`);
  }

  getContactInfo(): Observable<ContactInfo> {
    return this.http.get<ContactInfo>(`${this.apiUrl}/contact-info`);
  }

  submitContact(message: ContactMessage): Observable<ContactMessage> {
    return this.http.post<ContactMessage>(`${this.apiUrl}/contact`, message);
  }
}
