import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import {
  AdminService,
  VisitorStats,
  ChatLogSummary,
  ChatMessageDetail
} from '../../../core/services/admin.service';
import {
  PortfolioService,
  HeroSection,
  AboutSection,
  Skill,
  Project,
  Experience,
  Testimonial,
  ContactInfo,
  ContactMessage
} from '../../../core/services/portfolio.service';
import { Visitor } from '../../../core/services/visitor.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-layout">
      <!-- Sidebar -->
      <aside class="sidebar glass-panel">
        <div class="sidebar-brand">
          <i class="fa-solid fa-gauge-high"></i> Admin Dashboard
        </div>

        <ul class="sidebar-menu">
          <li [class.active]="activeTab() === 'VISITORS'" (click)="setTab('VISITORS')">
            <i class="fa-solid fa-users"></i> Visitors & Visits
          </li>
          <li [class.active]="activeTab() === 'MESSAGES'" (click)="setTab('MESSAGES')">
            <i class="fa-solid fa-inbox"></i> Inbox Messages
          </li>
          <li [class.active]="activeTab() === 'CHAT_LOGS'" (click)="setTab('CHAT_LOGS')">
            <i class="fa-solid fa-comments"></i> AI Chat Logs
          </li>
          <li [class.active]="activeTab() === 'HERO'" (click)="setTab('HERO')">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Hero Section
          </li>
          <li [class.active]="activeTab() === 'ABOUT'" (click)="setTab('ABOUT')">
            <i class="fa-solid fa-user-gear"></i> About Section
          </li>
          <li [class.active]="activeTab() === 'SKILLS'" (click)="setTab('SKILLS')">
            <i class="fa-solid fa-code"></i> Skills
          </li>
          <li [class.active]="activeTab() === 'PROJECTS'" (click)="setTab('PROJECTS')">
            <i class="fa-solid fa-laptop-code"></i> Projects
          </li>
          <li [class.active]="activeTab() === 'EXPERIENCE'" (click)="setTab('EXPERIENCE')">
            <i class="fa-solid fa-briefcase"></i> Experience
          </li>
          <li [class.active]="activeTab() === 'TESTIMONIALS'" (click)="setTab('TESTIMONIALS')">
            <i class="fa-solid fa-quote-left"></i> Testimonials
          </li>
        </ul>

        <div class="sidebar-footer">
          <button class="btn btn-sm btn-secondary btn-logout" (click)="logout()">
            <i class="fa-solid fa-right-from-bracket"></i> Logout
          </button>
        </div>
      </aside>

      <!-- Main Content Area -->
      <main class="dashboard-content">
        <!-- Top Bar -->
        <header class="topbar glass-panel">
          <div class="page-title">
            <h2>{{ activeTabTitle }}</h2>
          </div>
          <div class="user-info">
            <span><i class="fa-solid fa-circle-user"></i> Logged in as <strong>Admin</strong></span>
          </div>
        </header>

        <div class="content-body">
          <!-- TAB 1: VISITORS -->
          @if (activeTab() === 'VISITORS') {
            <div class="tab-pane">
              <!-- Stats Row -->
              <div class="stats-row">
                <div class="stat-box glass-panel">
                  <div class="icon"><i class="fa-solid fa-users"></i></div>
                  <div class="val">
                    <h3>{{ visitorStats()?.totalVisitors || 0 }}</h3>
                    <p>Total Unique Visitors</p>
                  </div>
                </div>
                <div class="stat-box glass-panel">
                  <div class="icon"><i class="fa-solid fa-eye"></i></div>
                  <div class="val">
                    <h3>{{ visitorStats()?.totalVisits || 0 }}</h3>
                    <p>Total Visits Recorded</p>
                  </div>
                </div>
                <div class="stat-box glass-panel">
                  <div class="icon"><i class="fa-solid fa-calendar-day"></i></div>
                  <div class="val">
                    <h3>{{ visitorStats()?.visitorsToday || 0 }}</h3>
                    <p>Visitors Today</p>
                  </div>
                </div>
              </div>

              <!-- Visitors Table -->
              <div class="table-card glass-panel">
                <div class="table-header">
                  <h3>Visitor Records (Who Contacted & Entered)</h3>
                </div>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Mobile Phone</th>
                      <th>Visits Count</th>
                      <th>First Visit</th>
                      <th>Last Visit</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (v of visitors(); track v.id) {
                      <tr>
                        <td><strong>{{ v.name }}</strong></td>
                        <td>{{ v.phone }}</td>
                        <td><span class="badge-count">{{ v.visitCount }} visits</span></td>
                        <td>{{ v.firstVisitedAt | date:'medium' }}</td>
                        <td>{{ v.lastVisitedAt | date:'medium' }}</td>
                        <td>
                          <button class="action-btn delete" (click)="deleteVisitor(v.id!)" title="Delete">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    } @empty {
                      <tr><td colspan="6" class="text-center">No visitors recorded yet.</td></tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <!-- TAB 2: MESSAGES -->
          @if (activeTab() === 'MESSAGES') {
            <div class="tab-pane">
              <div class="table-card glass-panel">
                <div class="table-header">
                  <h3>Contact Form Inbox Messages</h3>
                </div>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Sender Name</th>
                      <th>Email</th>
                      <th>Subject</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (msg of messages(); track msg.id) {
                      <tr [class.unread]="!msg.isRead">
                        <td><strong>{{ msg.senderName }}</strong></td>
                        <td>{{ msg.senderEmail }}</td>
                        <td>{{ msg.subject || 'N/A' }}</td>
                        <td class="msg-text">{{ msg.message }}</td>
                        <td>{{ msg.createdAt | date:'short' }}</td>
                        <td>
                          @if (!msg.isRead) {
                            <span class="status-badge unread">Unread</span>
                          } @else {
                            <span class="status-badge read">Read</span>
                          }
                        </td>
                        <td>
                          <div class="btn-group">
                            @if (!msg.isRead) {
                              <button class="action-btn check" (click)="markRead(msg.id!)" title="Mark Read">
                                <i class="fa-solid fa-check"></i>
                              </button>
                            }
                            <button class="action-btn delete" (click)="deleteMessage(msg.id!)" title="Delete">
                              <i class="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    } @empty {
                      <tr><td colspan="7" class="text-center">No messages in inbox.</td></tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <!-- TAB 3: CHAT LOGS -->
          @if (activeTab() === 'CHAT_LOGS') {
            <div class="tab-pane">
              <div class="table-card glass-panel">
                <div class="table-header">
                  <h3>AI Chatbot Conversation Logs</h3>
                </div>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Session ID</th>
                      <th>Visitor Name</th>
                      <th>Messages Count</th>
                      <th>Started At</th>
                      <th>Last Activity</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (log of chatLogs(); track log.sessionId) {
                      <tr>
                        <td>#{{ log.sessionId }}</td>
                        <td><strong>{{ log.visitorName }}</strong></td>
                        <td>{{ log.messageCount }} messages</td>
                        <td>{{ log.startedAt | date:'short' }}</td>
                        <td>{{ log.lastMessageAt | date:'short' }}</td>
                        <td>
                          <div class="btn-group">
                            <button class="action-btn view" (click)="viewChatSession(log.sessionId)" title="Inspect Chat">
                              <i class="fa-solid fa-eye"></i> View
                            </button>
                            <button class="action-btn delete" (click)="deleteChatLog(log.sessionId)" title="Delete Log">
                              <i class="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    } @empty {
                      <tr><td colspan="6" class="text-center">No chatbot conversations recorded yet.</td></tr>
                    }
                  </tbody>
                </table>
              </div>

              <!-- Chat Transcript Modal -->
              @if (selectedChatSession()) {
                <div class="modal-overlay" (click)="selectedChatSession.set(null)">
                  <div class="modal-card glass-panel" (click)="$event.stopPropagation()">
                    <div class="modal-header">
                      <h3><i class="fa-solid fa-robot"></i> Chat Session #{{ selectedSessionId }}</h3>
                      <button class="close-btn" (click)="selectedChatSession.set(null)"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <div class="modal-body">
                      @for (msg of selectedChatSession(); track msg.id) {
                        <div class="chat-row" [ngClass]="msg.role.toLowerCase()">
                          <span class="role-badge">{{ msg.role }}:</span>
                          <p>{{ msg.content }}</p>
                        </div>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          }

          <!-- TAB 4: HERO EDITOR -->
          @if (activeTab() === 'HERO') {
            <div class="tab-pane">
              <div class="form-card glass-panel">
                <h3>Edit Hero Section Content</h3>
                <form (ngSubmit)="saveHero()">
                  <div class="form-group">
                    <label>Greeting Text</label>
                    <input type="text" [(ngModel)]="heroForm.greeting" name="greeting" placeholder="Hello, I'm" />
                  </div>
                  <div class="form-group">
                    <label>Your Name</label>
                    <input type="text" [(ngModel)]="heroForm.name" name="name" placeholder="Prateek" />
                  </div>
                  <div class="form-group">
                    <label>Rotating Titles (JSON Array)</label>
                    <input type="text" [(ngModel)]="heroForm.titles" name="titles" placeholder='["Full-Stack Developer", "Java Engineer"]' />
                  </div>
                  <div class="form-group">
                    <label>Subtitle / Summary</label>
                    <textarea [(ngModel)]="heroForm.subtitle" name="subtitle"></textarea>
                  </div>
                  <button type="submit" class="btn btn-primary">Save Hero Changes</button>
                </form>
              </div>
            </div>
          }

          <!-- TAB 5: ABOUT EDITOR -->
          @if (activeTab() === 'ABOUT') {
            <div class="tab-pane">
              <div class="form-card glass-panel">
                <h3>Edit About Section Content</h3>
                <form (ngSubmit)="saveAbout()">
                  <div class="form-group">
                    <label>Bio Summary</label>
                    <textarea [(ngModel)]="aboutForm.bio" name="bio" rows="4"></textarea>
                  </div>
                  <div class="form-group">
                    <label>Image URL</label>
                    <input type="text" [(ngModel)]="aboutForm.imageUrl" name="imageUrl" />
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label>Years of Experience</label>
                      <input type="number" [(ngModel)]="aboutForm.yearsExp" name="yearsExp" />
                    </div>
                    <div class="form-group">
                      <label>Projects Completed Count</label>
                      <input type="number" [(ngModel)]="aboutForm.projectsCount" name="projectsCount" />
                    </div>
                    <div class="form-group">
                      <label>Clients Count</label>
                      <input type="number" [(ngModel)]="aboutForm.clientsCount" name="clientsCount" />
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary">Save About Changes</button>
                </form>
              </div>
            </div>
          }

          <!-- TAB 6: SKILLS CRUD -->
          @if (activeTab() === 'SKILLS') {
            <div class="tab-pane">
              <div class="form-card glass-panel">
                <h3>Add New Skill</h3>
                <form (ngSubmit)="saveSkill()">
                  <div class="form-row">
                    <div class="form-group">
                      <label>Skill Name</label>
                      <input type="text" [(ngModel)]="newSkill.name" name="skillName" required />
                    </div>
                    <div class="form-group">
                      <label>Category</label>
                      <select [(ngModel)]="newSkill.category" name="skillCategory">
                        <option value="BACKEND">BACKEND</option>
                        <option value="FRONTEND">FRONTEND</option>
                        <option value="TOOLS">TOOLS</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label>Proficiency (%)</label>
                      <input type="number" [(ngModel)]="newSkill.proficiency" name="skillProf" min="1" max="100" />
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">Add Skill</button>
                </form>
              </div>

              <div class="table-card glass-panel margin-top">
                <h3>Existing Skills List</h3>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Skill Name</th>
                      <th>Category</th>
                      <th>Proficiency</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (s of skills(); track s.id) {
                      <tr>
                        <td><strong>{{ s.name }}</strong></td>
                        <td>{{ s.category }}</td>
                        <td>{{ s.proficiency }}%</td>
                        <td>
                          <button class="action-btn delete" (click)="deleteSkill(s.id!)"><i class="fa-solid fa-trash"></i></button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <!-- TAB 7: PROJECTS CRUD -->
          @if (activeTab() === 'PROJECTS') {
            <div class="tab-pane">
              <div class="form-card glass-panel">
                <h3>Add New Project</h3>
                <form (ngSubmit)="saveProject()">
                  <div class="form-group">
                    <label>Project Title</label>
                    <input type="text" [(ngModel)]="newProject.title" name="pTitle" required />
                  </div>
                  <div class="form-group">
                    <label>Description</label>
                    <textarea [(ngModel)]="newProject.description" name="pDesc"></textarea>
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label>Category (WEB, API, MOBILE)</label>
                      <input type="text" [(ngModel)]="newProject.category" name="pCategory" />
                    </div>
                    <div class="form-group">
                      <label>Tech Tags (JSON Array or CSV)</label>
                      <input type="text" [(ngModel)]="newProject.techTags" name="pTags" placeholder='["Angular", "Spring Boot"]' />
                    </div>
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label>Live Demo URL</label>
                      <input type="text" [(ngModel)]="newProject.liveUrl" name="pLive" />
                    </div>
                    <div class="form-group">
                      <label>GitHub URL</label>
                      <input type="text" [(ngModel)]="newProject.githubUrl" name="pGit" />
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">Add Project</button>
                </form>
              </div>

              <div class="table-card glass-panel margin-top">
                <h3>Projects List</h3>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Tags</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (p of projects(); track p.id) {
                      <tr>
                        <td><strong>{{ p.title }}</strong></td>
                        <td>{{ p.category }}</td>
                        <td>{{ p.techTags }}</td>
                        <td>
                          <button class="action-btn delete" (click)="deleteProject(p.id!)"><i class="fa-solid fa-trash"></i></button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <!-- TAB 8: EXPERIENCE CRUD -->
          @if (activeTab() === 'EXPERIENCE') {
            <div class="tab-pane">
              <div class="form-card glass-panel">
                <h3>Add Experience / Education Entry</h3>
                <form (ngSubmit)="saveExperience()">
                  <div class="form-row">
                    <div class="form-group">
                      <label>Type</label>
                      <select [(ngModel)]="newExp.type" name="eType">
                        <option value="WORK">WORK</option>
                        <option value="EDUCATION">EDUCATION</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label>Title / Role / Degree</label>
                      <input type="text" [(ngModel)]="newExp.title" name="eTitle" required />
                    </div>
                    <div class="form-group">
                      <label>Organization / Company</label>
                      <input type="text" [(ngModel)]="newExp.organization" name="eOrg" required />
                    </div>
                  </div>
                  <div class="form-group">
                    <label>Description</label>
                    <textarea [(ngModel)]="newExp.description" name="eDesc"></textarea>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">Add Entry</button>
                </form>
              </div>

              <div class="table-card glass-panel margin-top">
                <h3>Experience Entries</h3>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Role</th>
                      <th>Organization</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (e of experience(); track e.id) {
                      <tr>
                        <td><span class="badge">{{ e.type }}</span></td>
                        <td><strong>{{ e.title }}</strong></td>
                        <td>{{ e.organization }}</td>
                        <td>
                          <button class="action-btn delete" (click)="deleteExperience(e.id!)"><i class="fa-solid fa-trash"></i></button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }

          <!-- TAB 9: TESTIMONIALS CRUD -->
          @if (activeTab() === 'TESTIMONIALS') {
            <div class="tab-pane">
              <div class="form-card glass-panel">
                <h3>Add Client Testimonial</h3>
                <form (ngSubmit)="saveTestimonial()">
                  <div class="form-row">
                    <div class="form-group">
                      <label>Client Name</label>
                      <input type="text" [(ngModel)]="newTestimonial.name" name="tName" required />
                    </div>
                    <div class="form-group">
                      <label>Role</label>
                      <input type="text" [(ngModel)]="newTestimonial.role" name="tRole" />
                    </div>
                    <div class="form-group">
                      <label>Company</label>
                      <input type="text" [(ngModel)]="newTestimonial.company" name="tComp" />
                    </div>
                  </div>
                  <div class="form-group">
                    <label>Quote / Feedback</label>
                    <textarea [(ngModel)]="newTestimonial.quote" name="tQuote" required></textarea>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm">Add Testimonial</button>
                </form>
              </div>

              <div class="table-card glass-panel margin-top">
                <h3>Testimonials List</h3>
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Company</th>
                      <th>Quote</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (t of testimonials(); track t.id) {
                      <tr>
                        <td><strong>{{ t.name }}</strong></td>
                        <td>{{ t.company }}</td>
                        <td class="msg-text">"{{ t.quote }}"</td>
                        <td>
                          <button class="action-btn delete" (click)="deleteTestimonial(t.id!)"><i class="fa-solid fa-trash"></i></button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }
        </div>
      </main>
    </div>
  `,
  styles: [`
    .admin-layout {
      display: flex;
      min-height: 100vh;
      background: var(--bg-dark);
    }

    .sidebar {
      width: 260px;
      padding: 24px 16px;
      display: flex;
      flex-direction: column;
      border-right: 1px solid var(--border-subtle);
      border-radius: 0;

      .sidebar-brand {
        font-family: var(--font-heading);
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--color-accent);
        margin-bottom: 30px;
        padding-left: 12px;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .sidebar-menu {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1;

        li {
          padding: 12px 16px;
          border-radius: 10px;
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          gap: 12px;

          &:hover {
            background: rgba(255, 255, 255, 0.05);
            color: var(--text-primary);
          }

          &.active {
            background: var(--gradient-main);
            color: #fff;
            font-weight: 600;
            box-shadow: 0 4px 15px var(--color-primary-glow);
          }
        }
      }

      .sidebar-footer {
        padding-top: 20px;
        border-top: 1px solid var(--border-subtle);

        .btn-logout {
          width: 100%;
        }
      }
    }

    .dashboard-content {
      flex: 1;
      padding: 30px;
      overflow-y: auto;

      .topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 24px;
        border-radius: 16px;
        margin-bottom: 30px;

        h2 { font-size: 1.4rem; margin: 0; }
        .user-info { font-size: 0.9rem; color: var(--text-secondary); }
      }
    }

    .stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-bottom: 30px;

      .stat-box {
        padding: 24px;
        display: flex;
        align-items: center;
        gap: 20px;

        .icon {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: rgba(34, 211, 238, 0.15);
          color: var(--color-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
        }

        .val {
          h3 { font-size: 1.8rem; margin: 0; }
          p { font-size: 0.85rem; color: var(--text-muted); margin: 0; }
        }
      }
    }

    .table-card, .form-card {
      padding: 24px;
      border-radius: 16px;

      &.margin-top {
        margin-top: 30px;
      }

      h3 { margin-bottom: 20px; font-size: 1.2rem; }
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;

      th, td {
        padding: 14px;
        text-align: left;
        border-bottom: 1px solid var(--border-subtle);
      }

      th {
        color: var(--text-muted);
        font-weight: 600;
        text-transform: uppercase;
        font-size: 0.78rem;
        letter-spacing: 0.5px;
      }

      tr.unread {
        background: rgba(99, 102, 241, 0.08);
      }

      .msg-text {
        max-width: 250px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .badge-count {
        padding: 4px 10px;
        border-radius: 12px;
        background: rgba(34, 211, 238, 0.15);
        color: var(--color-accent);
        font-weight: 600;
        font-size: 0.8rem;
      }

      .status-badge {
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 0.78rem;
        font-weight: 600;

        &.unread { background: rgba(239, 68, 68, 0.15); color: #ef4444; }
        &.read { background: rgba(16, 185, 129, 0.15); color: #10b981; }
      }

      .action-btn {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 6px 10px;
        border-radius: 6px;
        transition: var(--transition-fast);

        &.delete:hover { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        &.check:hover { color: #10b981; background: rgba(16, 185, 129, 0.1); }
        &.view:hover { color: var(--color-accent); background: rgba(34, 211, 238, 0.1); }
      }
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(10px);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-card {
      width: 100%;
      max-width: 600px;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      padding: 24px;

      .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;

        .close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 1.2rem;
          cursor: pointer;
        }
      }

      .modal-body {
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;

        .chat-row {
          padding: 12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          font-size: 0.9rem;

          &.user { border-left: 3px solid var(--color-accent); }
          &.assistant { border-left: 3px solid var(--color-primary); }

          .role-badge {
            font-weight: 700;
            font-size: 0.75rem;
            color: var(--color-accent);
            display: block;
            margin-bottom: 4px;
          }
        }
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private adminService = inject(AdminService);
  private portfolioService = inject(PortfolioService);
  private router = inject(Router);

  activeTab = signal<string>('VISITORS');

  visitorStats = signal<VisitorStats | null>(null);
  visitors = signal<Visitor[]>([]);
  messages = signal<ContactMessage[]>([]);
  chatLogs = signal<ChatLogSummary[]>([]);
  skills = signal<Skill[]>([]);
  projects = signal<Project[]>([]);
  experience = signal<Experience[]>([]);
  testimonials = signal<Testimonial[]>([]);

  selectedChatSession = signal<ChatMessageDetail[] | null>(null);
  selectedSessionId: number | null = null;

  // Forms data
  heroForm: HeroSection = { greeting: '', name: '', titles: '', subtitle: '', cvUrl: '' };
  aboutForm: AboutSection = { bio: '', imageUrl: '', yearsExp: 3, projectsCount: 15, clientsCount: 10 };

  newSkill: Skill = { name: '', category: 'BACKEND', icon: '', proficiency: 80 };
  newProject: Project = { title: '', description: '', imageUrl: '', liveUrl: '', githubUrl: '', techTags: '', category: 'WEB', featured: false };
  newExp: Experience = { type: 'WORK', title: '', organization: '', location: '', startDate: '', description: '' };
  newTestimonial: Testimonial = { name: '', role: '', company: '', quote: '', avatarUrl: '' };

  get activeTabTitle(): string {
    switch (this.activeTab()) {
      case 'VISITORS': return 'Visitors & Visits Analytics';
      case 'MESSAGES': return 'Contact Inbox Messages';
      case 'CHAT_LOGS': return 'AI Chatbot Logs';
      case 'HERO': return 'Hero Section Content Editor';
      case 'ABOUT': return 'About Section Content Editor';
      case 'SKILLS': return 'Skills Management';
      case 'PROJECTS': return 'Projects Management';
      case 'EXPERIENCE': return 'Experience & Education';
      case 'TESTIMONIALS': return 'Client Testimonials';
      default: return 'Dashboard';
    }
  }

  ngOnInit() {
    this.loadData();
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
    this.loadData();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  loadData() {
    this.adminService.getVisitorStats().subscribe(res => this.visitorStats.set(res));
    this.adminService.getVisitors().subscribe(res => this.visitors.set(res || []));
    this.adminService.getMessages().subscribe(res => this.messages.set(res || []));
    this.adminService.getChatLogs().subscribe(res => this.chatLogs.set(res || []));

    this.portfolioService.getSkills().subscribe(res => this.skills.set(res || []));
    this.portfolioService.getProjects().subscribe(res => this.projects.set(res || []));
    this.portfolioService.getExperience().subscribe(res => this.experience.set(res || []));
    this.portfolioService.getTestimonials().subscribe(res => this.testimonials.set(res || []));

    this.portfolioService.getHero().subscribe(res => { if (res) this.heroForm = res; });
    this.portfolioService.getAbout().subscribe(res => { if (res) this.aboutForm = res; });
  }

  // Delete Handlers
  deleteVisitor(id: number) {
    if (confirm('Delete visitor record?')) {
      this.adminService.deleteVisitor(id).subscribe(() => this.loadData());
    }
  }

  markRead(id: number) {
    this.adminService.markMessageRead(id).subscribe(() => this.loadData());
  }

  deleteMessage(id: number) {
    if (confirm('Delete message?')) {
      this.adminService.deleteMessage(id).subscribe(() => this.loadData());
    }
  }

  viewChatSession(sessionId: number) {
    this.selectedSessionId = sessionId;
    this.adminService.getChatSessionDetail(sessionId).subscribe(msgs => this.selectedChatSession.set(msgs));
  }

  deleteChatLog(sessionId: number) {
    if (confirm('Delete chat session log?')) {
      this.adminService.deleteChatSession(sessionId).subscribe(() => this.loadData());
    }
  }

  // Save Handlers
  saveHero() {
    this.adminService.updateHero(this.heroForm).subscribe(() => alert('Hero Section updated!'));
  }

  saveAbout() {
    this.adminService.updateAbout(this.aboutForm).subscribe(() => alert('About Section updated!'));
  }

  saveSkill() {
    if (!this.newSkill.name) return;
    this.adminService.createSkill(this.newSkill).subscribe(() => {
      this.newSkill = { name: '', category: 'BACKEND', icon: '', proficiency: 80 };
      this.loadData();
    });
  }

  deleteSkill(id: number) {
    this.adminService.deleteSkill(id).subscribe(() => this.loadData());
  }

  saveProject() {
    if (!this.newProject.title) return;
    this.adminService.createProject(this.newProject).subscribe(() => {
      this.newProject = { title: '', description: '', imageUrl: '', liveUrl: '', githubUrl: '', techTags: '', category: 'WEB', featured: false };
      this.loadData();
    });
  }

  deleteProject(id: number) {
    this.adminService.deleteProject(id).subscribe(() => this.loadData());
  }

  saveExperience() {
    if (!this.newExp.title || !this.newExp.organization) return;
    this.adminService.createExperience(this.newExp).subscribe(() => {
      this.newExp = { type: 'WORK', title: '', organization: '', location: '', startDate: '', description: '' };
      this.loadData();
    });
  }

  deleteExperience(id: number) {
    this.adminService.deleteExperience(id).subscribe(() => this.loadData());
  }

  saveTestimonial() {
    if (!this.newTestimonial.name || !this.newTestimonial.quote) return;
    this.adminService.createTestimonial(this.newTestimonial).subscribe(() => {
      this.newTestimonial = { name: '', role: '', company: '', quote: '', avatarUrl: '' };
      this.loadData();
    });
  }

  deleteTestimonial(id: number) {
    this.adminService.deleteTestimonial(id).subscribe(() => this.loadData());
  }
}
