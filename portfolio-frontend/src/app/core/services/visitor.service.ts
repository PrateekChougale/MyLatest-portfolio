import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Visitor {
  id?: number;
  name: string;
  phone: string;
  visitCount?: number;
  firstVisitedAt?: string;
  lastVisitedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class VisitorService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/public/visitors`;

  // Signals for reactive state
  visitorId = signal<number | null>(this.getStoredVisitorId());
  showPopup = signal<boolean>(!this.getStoredVisitorId());
  visitorName = signal<string>(localStorage.getItem('portfolio_visitor_name') || '');

  initVisitorSession() {
    const storedId = this.getStoredVisitorId();
    if (storedId) {
      // Record visit for returning user
      this.recordReturnVisit(storedId).subscribe({
        error: (err) => console.log('Silently ignored visit recording error', err)
      });
    }
  }

  registerNewVisitor(name: string, phone: string): Observable<{ visitorId: number }> {
    return this.http.post<{ visitorId: number }>(this.apiUrl, { name, phone }).pipe(
      tap(res => {
        if (res && res.visitorId) {
          localStorage.setItem('portfolio_visitor_id', res.visitorId.toString());
          localStorage.setItem('portfolio_visitor_name', name);
          this.visitorId.set(res.visitorId);
          this.visitorName.set(name);
          this.showPopup.set(false);
        }
      })
    );
  }

  recordReturnVisit(visitorId: number): Observable<{ visitCount: number }> {
    return this.http.post<{ visitCount: number }>(`${this.apiUrl}/${visitorId}/visit`, {});
  }

  private getStoredVisitorId(): number | null {
    const idStr = localStorage.getItem('portfolio_visitor_id');
    return idStr ? parseInt(idStr, 10) : null;
  }
}
