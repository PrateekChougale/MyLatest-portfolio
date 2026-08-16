import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { VisitorService } from './visitor.service';
import { environment } from '../../../environments/environment';

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private http = inject(HttpClient);
  private visitorService = inject(VisitorService);
  private apiUrl = `${environment.apiUrl}/public/chat`;

  isOpen = signal<boolean>(false);
  sessionId = signal<number | null>(null);
  messages = signal<ChatMessage[]>([
    {
      sender: 'bot',
      text: "Hi there! 👋 I'm Prateek's AI Assistant. Feel free to ask me anything about his skills, experience, or projects!",
      timestamp: new Date()
    }
  ]);
  isLoading = signal<boolean>(false);

  toggleChat() {
    this.isOpen.update(val => !val);
  }

  sendMessage(messageText: string): Observable<{ sessionId: number; reply: string }> {
    if (!messageText.trim()) return new Observable();

    // Append user message immediately
    const userMsg: ChatMessage = { sender: 'user', text: messageText, timestamp: new Date() };
    this.messages.update(msgs => [...msgs, userMsg]);
    this.isLoading.set(true);

    const payload = {
      visitorId: this.visitorService.visitorId(),
      sessionId: this.sessionId(),
      message: messageText
    };

    return this.http.post<{ sessionId: number; reply: string }>(this.apiUrl, payload).pipe(
      tap({
        next: (res) => {
          this.sessionId.set(res.sessionId);
          const botMsg: ChatMessage = { sender: 'bot', text: res.reply, timestamp: new Date() };
          this.messages.update(msgs => [...msgs, botMsg]);
          this.isLoading.set(false);
        },
        error: () => {
          const errorMsg: ChatMessage = {
            sender: 'bot',
            text: "I'm having trouble connecting to the backend right now. Please feel free to reach out via the Contact form!",
            timestamp: new Date()
          };
          this.messages.update(msgs => [...msgs, errorMsg]);
          this.isLoading.set(false);
        }
      })
    );
  }
}
