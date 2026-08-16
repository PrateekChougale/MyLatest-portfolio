import { Component, inject, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService } from '../../../core/services/chatbot.service';

@Component({
  selector: 'app-chatbot-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Floating Chat Trigger Button -->
    <button class="chatbot-trigger" (click)="chatbotService.toggleChat()" aria-label="Open AI Chatbot">
      @if (!chatbotService.isOpen()) {
        <div class="pulse-ring"></div>
        <i class="fa-solid fa-robot"></i>
        <span class="tooltip">Ask Prateek's AI</span>
      } @else {
        <i class="fa-solid fa-xmark"></i>
      }
    </button>

    <!-- Expandable Chat Window -->
    @if (chatbotService.isOpen()) {
      <div class="chat-window glass-panel">
        <div class="chat-header">
          <div class="header-info">
            <div class="avatar"><i class="fa-solid fa-bot"></i></div>
            <div>
              <h3>Prateek's Assistant</h3>
              <span class="status"><i class="fa-solid fa-circle"></i> Online • Powered by Gemini</span>
            </div>
          </div>
          <button class="close-btn" (click)="chatbotService.toggleChat()"><i class="fa-solid fa-minus"></i></button>
        </div>

        <div class="chat-body" #chatBody>
          @for (msg of chatbotService.messages(); track $index) {
            <div class="chat-message" [ngClass]="msg.sender">
              <div class="message-content">
                <p>{{ msg.text }}</p>
                <span class="time">{{ msg.timestamp | date:'shortTime' }}</span>
              </div>
            </div>
          }

          @if (chatbotService.isLoading()) {
            <div class="chat-message bot typing">
              <div class="message-content">
                <div class="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          }
        </div>

        <form (ngSubmit)="send()" class="chat-footer">
          <input
            type="text"
            [(ngModel)]="userPrompt"
            name="prompt"
            placeholder="Ask about skills, projects..."
            [disabled]="chatbotService.isLoading()"
          />
          <button type="submit" [disabled]="!userPrompt.trim() || chatbotService.isLoading()">
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    }
  `,
  styles: [`
    .chatbot-trigger {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: var(--gradient-main);
      color: #fff;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      z-index: 999;
      box-shadow: 0 8px 25px var(--color-primary-glow);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition-normal);

      &:hover {
        transform: scale(1.08);
        box-shadow: 0 12px 35px var(--color-primary-glow);

        .tooltip {
          opacity: 1;
          visibility: visible;
          transform: translateX(-10px);
        }
      }

      .pulse-ring {
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 2px solid var(--color-accent);
        animation: pulse 2s infinite;
      }

      .tooltip {
        position: absolute;
        right: 70px;
        background: rgba(17, 17, 24, 0.9);
        color: var(--text-primary);
        padding: 6px 12px;
        border-radius: 8px;
        font-size: 0.8rem;
        font-weight: 500;
        white-space: nowrap;
        opacity: 0;
        visibility: hidden;
        transition: var(--transition-fast);
        border: 1px solid var(--border-subtle);
        pointer-events: none;
      }
    }

    .chat-window {
      position: fixed;
      bottom: 100px;
      right: 30px;
      width: 370px;
      height: 500px;
      z-index: 998;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(99, 102, 241, 0.2);
      animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      @media (max-width: 480px) {
        width: calc(100vw - 40px);
        right: 20px;
        bottom: 90px;
        height: 450px;
      }

      .chat-header {
        padding: 16px 20px;
        background: rgba(255, 255, 255, 0.04);
        border-bottom: 1px solid var(--border-subtle);
        display: flex;
        align-items: center;
        justify-content: space-between;

        .header-info {
          display: flex;
          align-items: center;
          gap: 12px;

          .avatar {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: var(--gradient-accent);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.1rem;
            color: #fff;
          }

          h3 {
            font-size: 1rem;
            margin: 0;
          }

          .status {
            font-size: 0.75rem;
            color: var(--text-secondary);
            display: flex;
            align-items: center;
            gap: 4px;

            i {
              font-size: 0.5rem;
              color: #10b981;
            }
          }
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          font-size: 1rem;
          padding: 6px;

          &:hover {
            color: var(--text-primary);
          }
        }
      }

      .chat-body {
        flex: 1;
        padding: 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;

        .chat-message {
          display: flex;
          max-width: 85%;

          &.user {
            align-self: flex-end;
            .message-content {
              background: var(--gradient-main);
              color: #fff;
              border-radius: 16px 16px 2px 16px;
            }
          }

          &.bot {
            align-self: flex-start;
            .message-content {
              background: rgba(255, 255, 255, 0.07);
              color: var(--text-primary);
              border: 1px solid var(--border-subtle);
              border-radius: 16px 16px 16px 2px;
            }
          }

          .message-content {
            padding: 12px 16px;
            font-size: 0.9rem;
            line-height: 1.4;

            p { margin: 0; }

            .time {
              display: block;
              font-size: 0.68rem;
              opacity: 0.7;
              margin-top: 4px;
              text-align: right;
            }
          }

          &.typing {
            .typing-dots {
              display: flex;
              gap: 4px;
              padding: 4px 0;

              span {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: var(--text-secondary);
                animation: typing 1.4s infinite ease-in-out both;

                &:nth-child(1) { animation-delay: 0s; }
                &:nth-child(2) { animation-delay: 0.2s; }
                &:nth-child(3) { animation-delay: 0.4s; }
              }
            }
          }
        }
      }

      .chat-footer {
        padding: 12px 16px;
        background: rgba(255, 255, 255, 0.03);
        border-top: 1px solid var(--border-subtle);
        display: flex;
        gap: 8px;

        input {
          flex: 1;
          padding: 10px 14px;
          border-radius: 20px;
          border: 1px solid var(--border-subtle);
          background: rgba(0, 0, 0, 0.3);
          color: var(--text-primary);
          font-size: 0.88rem;
          outline: none;

          &:focus {
            border-color: var(--color-primary);
          }
        }

        button {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--gradient-main);
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;

          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
    }

    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.8; }
      100% { transform: scale(1.4); opacity: 0; }
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes typing {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }
  `]
})
export class ChatbotWidgetComponent implements AfterViewChecked {
  chatbotService = inject(ChatbotService);
  userPrompt = '';

  @ViewChild('chatBody') private chatBody!: ElementRef;

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  send() {
    if (!this.userPrompt.trim()) return;
    const text = this.userPrompt;
    this.userPrompt = '';
    this.chatbotService.sendMessage(text).subscribe();
  }

  private scrollToBottom(): void {
    try {
      if (this.chatBody) {
        this.chatBody.nativeElement.scrollTop = this.chatBody.nativeElement.scrollHeight;
      }
    } catch (err) {}
  }
}
