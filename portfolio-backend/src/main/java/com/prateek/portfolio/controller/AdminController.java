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
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final PortfolioService portfolioService;
    private final VisitorService visitorService;
    private final ChatbotService chatbotService;

    // ─── Hero ───
    @PutMapping("/hero")
    public ResponseEntity<?> updateHero(@RequestBody HeroSection hero) {
        return ResponseEntity.ok(portfolioService.saveHero(hero));
    }

    // ─── About ───
    @PutMapping("/about")
    public ResponseEntity<?> updateAbout(@RequestBody AboutSection about) {
        return ResponseEntity.ok(portfolioService.saveAbout(about));
    }

    // ─── Skills ───
    @PostMapping("/skills")
    public ResponseEntity<?> createSkill(@RequestBody Skill skill) {
        return ResponseEntity.ok(portfolioService.saveSkill(skill));
    }

    @PutMapping("/skills/{id}")
    public ResponseEntity<?> updateSkill(@PathVariable Long id, @RequestBody Skill skill) {
        skill.setId(id);
        return ResponseEntity.ok(portfolioService.saveSkill(skill));
    }

    @DeleteMapping("/skills/{id}")
    public ResponseEntity<?> deleteSkill(@PathVariable Long id) {
        portfolioService.deleteSkill(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    // ─── Projects ───
    @PostMapping("/projects")
    public ResponseEntity<?> createProject(@RequestBody Project project) {
        return ResponseEntity.ok(portfolioService.saveProject(project));
    }

    @PutMapping("/projects/{id}")
    public ResponseEntity<?> updateProject(@PathVariable Long id, @RequestBody Project project) {
        project.setId(id);
        return ResponseEntity.ok(portfolioService.saveProject(project));
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable Long id) {
        portfolioService.deleteProject(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    // ─── Experience ───
    @PostMapping("/experience")
    public ResponseEntity<?> createExperience(@RequestBody Experience experience) {
        return ResponseEntity.ok(portfolioService.saveExperience(experience));
    }

    @PutMapping("/experience/{id}")
    public ResponseEntity<?> updateExperience(@PathVariable Long id, @RequestBody Experience experience) {
        experience.setId(id);
        return ResponseEntity.ok(portfolioService.saveExperience(experience));
    }

    @DeleteMapping("/experience/{id}")
    public ResponseEntity<?> deleteExperience(@PathVariable Long id) {
        portfolioService.deleteExperience(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    // ─── Testimonials ───
    @PostMapping("/testimonials")
    public ResponseEntity<?> createTestimonial(@RequestBody Testimonial testimonial) {
        return ResponseEntity.ok(portfolioService.saveTestimonial(testimonial));
    }

    @PutMapping("/testimonials/{id}")
    public ResponseEntity<?> updateTestimonial(@PathVariable Long id, @RequestBody Testimonial testimonial) {
        testimonial.setId(id);
        return ResponseEntity.ok(portfolioService.saveTestimonial(testimonial));
    }

    @DeleteMapping("/testimonials/{id}")
    public ResponseEntity<?> deleteTestimonial(@PathVariable Long id) {
        portfolioService.deleteTestimonial(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    // ─── Contact Info ───
    @PutMapping("/contact-info")
    public ResponseEntity<?> updateContactInfo(@RequestBody ContactInfo info) {
        return ResponseEntity.ok(portfolioService.saveContactInfo(info));
    }

    // ─── Messages ───
    @GetMapping("/messages")
    public ResponseEntity<?> getMessages() {
        return ResponseEntity.ok(portfolioService.getAllMessages());
    }

    @PutMapping("/messages/{id}/read")
    public ResponseEntity<?> markMessageRead(@PathVariable Long id) {
        portfolioService.markMessageRead(id);
        return ResponseEntity.ok(Map.of("read", true));
    }

    @DeleteMapping("/messages/{id}")
    public ResponseEntity<?> deleteMessage(@PathVariable Long id) {
        portfolioService.deleteMessage(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    // ─── Visitors ───
    @GetMapping("/visitors")
    public ResponseEntity<?> getVisitors() {
        return ResponseEntity.ok(visitorService.getAllVisitors());
    }

    @GetMapping("/visitors/stats")
    public ResponseEntity<?> getVisitorStats() {
        return ResponseEntity.ok(visitorService.getVisitorStats());
    }

    @DeleteMapping("/visitors/{id}")
    public ResponseEntity<?> deleteVisitor(@PathVariable Long id) {
        visitorService.deleteVisitor(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }

    // ─── Chat Logs ───
    @GetMapping("/chat-logs")
    public ResponseEntity<?> getChatLogs() {
        return ResponseEntity.ok(chatbotService.getAllChatLogs());
    }

    @GetMapping("/chat-logs/{sessionId}")
    public ResponseEntity<?> getChatSession(@PathVariable Long sessionId) {
        return ResponseEntity.ok(chatbotService.getSessionMessages(sessionId));
    }

    @DeleteMapping("/chat-logs/{sessionId}")
    public ResponseEntity<?> deleteChatSession(@PathVariable Long sessionId) {
        chatbotService.deleteSession(sessionId);
        return ResponseEntity.ok(Map.of("deleted", true));
    }
}
