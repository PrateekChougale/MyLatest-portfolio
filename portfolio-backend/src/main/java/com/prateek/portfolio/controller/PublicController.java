package com.prateek.portfolio.controller;

import com.prateek.portfolio.model.*;
import com.prateek.portfolio.service.ChatbotService;
import com.prateek.portfolio.service.PortfolioService;
import com.prateek.portfolio.service.VisitorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final PortfolioService portfolioService;
    private final VisitorService visitorService;
    private final ChatbotService chatbotService;

    // ─── Portfolio Sections ───

    @GetMapping("/hero")
    public ResponseEntity<?> getHero() {
        return portfolioService.getHero()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.noContent().build());
    }

    @GetMapping("/about")
    public ResponseEntity<?> getAbout() {
        return portfolioService.getAbout()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.noContent().build());
    }

    @GetMapping("/skills")
    public ResponseEntity<?> getSkills() {
        return ResponseEntity.ok(portfolioService.getAllSkills());
    }

    @GetMapping("/projects")
    public ResponseEntity<?> getProjects() {
        return ResponseEntity.ok(portfolioService.getAllProjects());
    }

    @GetMapping("/experience")
    public ResponseEntity<?> getExperience() {
        return ResponseEntity.ok(portfolioService.getAllExperience());
    }

    @GetMapping("/testimonials")
    public ResponseEntity<?> getTestimonials() {
        return ResponseEntity.ok(portfolioService.getAllTestimonials());
    }

    @GetMapping("/contact-info")
    public ResponseEntity<?> getContactInfo() {
        return portfolioService.getContactInfo()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.noContent().build());
    }

    // ─── Contact Form ───

    @PostMapping("/contact")
    public ResponseEntity<?> submitContact(@RequestBody ContactMessage message) {
        return ResponseEntity.ok(portfolioService.saveMessage(message));
    }

    // ─── Visitor Tracking ───

    @PostMapping("/visitors")
    public ResponseEntity<?> registerVisitor(@RequestBody Map<String, String> body) {
        String name = body.get("name");
        String phone = body.get("phone");
        Visitor visitor = visitorService.registerVisitor(name, phone);
        return ResponseEntity.ok(Map.of("visitorId", visitor.getId()));
    }

    @PostMapping("/visitors/{id}/visit")
    public ResponseEntity<?> recordVisit(@PathVariable Long id) {
        return visitorService.recordVisit(id)
                .map(v -> ResponseEntity.ok(Map.of("visitCount", v.getVisitCount())))
                .orElse(ResponseEntity.notFound().build());
    }

    // ─── AI Chatbot ───

    @PostMapping("/chat")
    public ResponseEntity<?> chat(@RequestBody Map<String, Object> body) {
        Long visitorId = body.get("visitorId") != null ? Long.valueOf(body.get("visitorId").toString()) : null;
        Long sessionId = body.get("sessionId") != null ? Long.valueOf(body.get("sessionId").toString()) : null;
        String message = (String) body.get("message");
        return ResponseEntity.ok(chatbotService.chat(visitorId, sessionId, message));
    }
}
