# Prateek's Portfolio Website

A modern, full-stack portfolio website with an Angular frontend, Spring Boot backend, MySQL database, AI chatbot, and a dedicated admin panel.

## Tech Stack

| Layer | Technology |
|:---|:---|
| Frontend | Angular 19 (Standalone, Signals) |
| Styling | SCSS + GSAP |
| Backend | Java 17 + Spring Boot 3.4 |
| Database | MySQL 8.0 |
| Auth | Spring Security + JWT |
| AI Chatbot | Google Gemini via Spring AI |

## Project Structure

```
Prateek-portfolio/
├── portfolio-frontend/    # Angular app
├── portfolio-backend/     # Spring Boot app
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 24+, npm 11+
- JDK 17+
- Maven 3.9+
- MySQL 8.0

### Backend
```bash
cd portfolio-backend
mvn spring-boot:run
```

### Frontend
```bash
cd portfolio-frontend
npm install
ng serve
```

## Features
- 🌟 Premium dark-mode portfolio with GSAP animations
- 🤖 AI-powered chatbot (Gemini) for visitor interaction
- 🚪 Visitor tracking with entry popup
- 🔐 Admin panel for full content management
- 📱 Fully responsive design
