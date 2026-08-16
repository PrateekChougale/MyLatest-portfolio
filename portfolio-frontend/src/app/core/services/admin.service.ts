import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  HeroSection,
  AboutSection,
  Skill,
  Project,
  Experience,
  Testimonial,
  ContactInfo,
  ContactMessage
} from './portfolio.service';
import { Visitor } from './visitor.service';

export interface VisitorStats {
  totalVisitors: number;
  totalVisits: number;
  visitorsToday: number;
}

export interface ChatLogSummary {
  sessionId: number;
  visitorName: string;
  messageCount: number;
  startedAt: string;
  lastMessageAt: string;
}

export interface ChatMessageDetail {
  id: number;
  role: 'USER' | 'ASSISTANT';
  content: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/admin`;

  // Hero
  updateHero(hero: HeroSection): Observable<HeroSection> {
    return this.http.put<HeroSection>(`${this.apiUrl}/hero`, hero);
  }

  // About
  updateAbout(about: AboutSection): Observable<AboutSection> {
    return this.http.put<AboutSection>(`${this.apiUrl}/about`, about);
  }

  // Skills
  createSkill(skill: Skill): Observable<Skill> {
    return this.http.post<Skill>(`${this.apiUrl}/skills`, skill);
  }

  updateSkill(id: number, skill: Skill): Observable<Skill> {
    return this.http.put<Skill>(`${this.apiUrl}/skills/${id}`, skill);
  }

  deleteSkill(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/skills/${id}`);
  }

  // Projects
  createProject(project: Project): Observable<Project> {
    return this.http.post<Project>(`${this.apiUrl}/projects`, project);
  }

  updateProject(id: number, project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/projects/${id}`, project);
  }

  deleteProject(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/projects/${id}`);
  }

  // Experience
  createExperience(exp: Experience): Observable<Experience> {
    return this.http.post<Experience>(`${this.apiUrl}/experience`, exp);
  }

  updateExperience(id: number, exp: Experience): Observable<Experience> {
    return this.http.put<Experience>(`${this.apiUrl}/experience/${id}`, exp);
  }

  deleteExperience(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/experience/${id}`);
  }

  // Testimonials
  createTestimonial(testimonial: Testimonial): Observable<Testimonial> {
    return this.http.post<Testimonial>(`${this.apiUrl}/testimonials`, testimonial);
  }

  updateTestimonial(id: number, testimonial: Testimonial): Observable<Testimonial> {
    return this.http.put<Testimonial>(`${this.apiUrl}/testimonials/${id}`, testimonial);
  }

  deleteTestimonial(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/testimonials/${id}`);
  }

  // Contact Info
  updateContactInfo(info: ContactInfo): Observable<ContactInfo> {
    return this.http.put<ContactInfo>(`${this.apiUrl}/contact-info`, info);
  }

  // Messages
  getMessages(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(`${this.apiUrl}/messages`);
  }

  markMessageRead(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/messages/${id}/read`, {});
  }

  deleteMessage(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/messages/${id}`);
  }

  // Visitors
  getVisitors(): Observable<Visitor[]> {
    return this.http.get<Visitor[]>(`${this.apiUrl}/visitors`);
  }

  getVisitorStats(): Observable<VisitorStats> {
    return this.http.get<VisitorStats>(`${this.apiUrl}/visitors/stats`);
  }

  deleteVisitor(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/visitors/${id}`);
  }

  // Chat Logs
  getChatLogs(): Observable<ChatLogSummary[]> {
    return this.http.get<ChatLogSummary[]>(`${this.apiUrl}/chat-logs`);
  }

  getChatSessionDetail(sessionId: number): Observable<ChatMessageDetail[]> {
    return this.http.get<ChatMessageDetail[]>(`${this.apiUrl}/chat-logs/${sessionId}`);
  }

  deleteChatSession(sessionId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/chat-logs/${sessionId}`);
  }
}
