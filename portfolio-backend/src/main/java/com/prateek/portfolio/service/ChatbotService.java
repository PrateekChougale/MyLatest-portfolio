package com.prateek.portfolio.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.prateek.portfolio.model.*;
import com.prateek.portfolio.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatbotService {

    @Value("${spring.ai.google.genai.api-key:your-gemini-api-key-here}")
    private String apiKey;

    private final ChatSessionRepository sessionRepo;
    private final ChatMessageRepository messageRepo;
    private final VisitorRepository visitorRepo;
    private final PortfolioService portfolioService;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public Map<String, Object> chat(Long visitorId, Long sessionId, String userMessage) {
        // Get or create session
        ChatSession session;
        if (sessionId != null) {
            session = sessionRepo.findById(sessionId).orElseGet(() -> createSession(visitorId));
        } else {
            session = createSession(visitorId);
        }

        // Save user message
        saveMessage(session, "USER", userMessage);
        session.setLastMessageAt(LocalDateTime.now());
        sessionRepo.save(session);

        // Build context from portfolio data
        String systemPrompt = buildSystemPrompt();

        // Get conversation history for this session
        List<ChatMessageEntity> history = messageRepo.findBySessionIdOrderByCreatedAtAsc(session.getId());

        // Call Gemini AI REST API
        String aiResponse = callGeminiApi(systemPrompt, history, userMessage);

        // Save AI response
        saveMessage(session, "ASSISTANT", aiResponse);

        Map<String, Object> result = new HashMap<>();
        result.put("sessionId", session.getId());
        result.put("reply", aiResponse);
        return result;
    }

    private String callGeminiApi(String systemPrompt, List<ChatMessageEntity> history, String userMessage) {
        if (apiKey == null || apiKey.equals("your-gemini-api-key-here") || apiKey.isBlank()) {
            return generateFallbackResponse(userMessage);
        }

        try {
            String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + apiKey;

            Map<String, Object> requestBody = new HashMap<>();
            
            // System instruction
            Map<String, Object> systemInstruction = new HashMap<>();
            systemInstruction.put("parts", List.of(Map.of("text", systemPrompt)));
            requestBody.put("system_instruction", systemInstruction);

            // Contents history
            List<Map<String, Object>> contents = new ArrayList<>();
            for (ChatMessageEntity msg : history) {
                String role = "USER".equalsIgnoreCase(msg.getRole()) ? "user" : "model";
                contents.add(Map.of(
                        "role", role,
                        "parts", List.of(Map.of("text", msg.getContent()))
                ));
            }
            requestBody.put("contents", contents);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<String> entity = new HttpEntity<>(objectMapper.writeValueAsString(requestBody), headers);
            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                JsonNode root = objectMapper.readTree(response.getBody());
                JsonNode candidates = root.path("candidates");
                if (candidates.isArray() && candidates.size() > 0) {
                    JsonNode textNode = candidates.get(0).path("content").path("parts").get(0).path("text");
                    if (!textNode.isMissingNode()) {
                        return textNode.asText();
                    }
                }
            }
        } catch (Exception e) {
            log.error("Gemini API call failed: {}", e.getMessage());
        }

        return generateFallbackResponse(userMessage);
    }

    private String generateFallbackResponse(String query) {
        String q = query.toLowerCase();
        if (q.contains("skill") || q.contains("tech") || q.contains("stack")) {
            return "Prateek is proficient in Java 17, Spring Boot, MySQL, Angular, REST APIs, TypeScript, HTML/CSS, Git, Docker, and AWS!";
        } else if (q.contains("project") || q.contains("work")) {
            return "Prateek has built full-stack applications including E-Commerce Platforms, Task Management Systems, and REST APIs.";
        } else if (q.contains("contact") || q.contains("email") || q.contains("reach") || q.contains("hire")) {
            return "You can get in touch with Prateek directly using the Contact form at the bottom of the page or via email at prateek@example.com.";
        } else if (q.contains("experience") || q.contains("job") || q.contains("education")) {
            return "Prateek has 3+ years of experience in Full-Stack Development specializing in Java, Spring Boot, and Angular ecosystems.";
        }
        return "Hi! I am Prateek's AI Assistant. Prateek is a Full-Stack Developer specializing in Java, Spring Boot, Angular, and MySQL. Feel free to ask about his skills, projects, or experience!";
    }

    public List<Map<String, Object>> getAllChatLogs() {
        return sessionRepo.findAllByOrderByLastMessageAtDesc().stream().map(session -> {
            Map<String, Object> log = new HashMap<>();
            log.put("sessionId", session.getId());
            log.put("visitorName", session.getVisitor() != null ? session.getVisitor().getName() : "Unknown Visitor");
            log.put("messageCount", messageRepo.countBySessionId(session.getId()));
            log.put("startedAt", session.getStartedAt());
            log.put("lastMessageAt", session.getLastMessageAt());
            return log;
        }).collect(Collectors.toList());
    }

    public List<ChatMessageEntity> getSessionMessages(Long sessionId) {
        return messageRepo.findBySessionIdOrderByCreatedAtAsc(sessionId);
    }

    public void deleteSession(Long sessionId) {
        messageRepo.deleteBySessionId(sessionId);
        sessionRepo.deleteById(sessionId);
    }

    private ChatSession createSession(Long visitorId) {
        Visitor visitor = visitorId != null ? visitorRepo.findById(visitorId).orElse(null) : null;
        ChatSession session = ChatSession.builder()
                .visitor(visitor)
                .startedAt(LocalDateTime.now())
                .lastMessageAt(LocalDateTime.now())
                .build();
        return sessionRepo.save(session);
    }

    private void saveMessage(ChatSession session, String role, String content) {
        ChatMessageEntity msg = ChatMessageEntity.builder()
                .session(session)
                .role(role)
                .content(content)
                .createdAt(LocalDateTime.now())
                .build();
        messageRepo.save(msg);
    }

    private String buildSystemPrompt() {
        StringBuilder sb = new StringBuilder();
        sb.append("You are Prateek's AI portfolio assistant. You answer questions about Prateek's skills, projects, experience, and background.\n");
        sb.append("Be friendly, professional, and concise. If asked something you don't know about Prateek, politely suggest using the contact form.\n\n");

        portfolioService.getHero().ifPresent(hero -> {
            sb.append("=== ABOUT PRATEEK ===\n");
            sb.append("Name: ").append(hero.getName()).append("\n");
            sb.append("Titles: ").append(hero.getTitles()).append("\n");
            sb.append("Subtitle: ").append(hero.getSubtitle()).append("\n\n");
        });

        portfolioService.getAbout().ifPresent(about -> {
            sb.append("=== BIO ===\n");
            sb.append(about.getBio()).append("\n");
            sb.append("Years of Experience: ").append(about.getYearsExp()).append("\n");
            sb.append("Projects Completed: ").append(about.getProjectsCount()).append("\n\n");
        });

        List<Skill> skills = portfolioService.getAllSkills();
        if (!skills.isEmpty()) {
            sb.append("=== SKILLS ===\n");
            skills.forEach(s -> sb.append("- ").append(s.getName())
                    .append(" (").append(s.getCategory()).append(", ")
                    .append(s.getProficiency()).append("%)\n"));
            sb.append("\n");
        }

        List<Project> projects = portfolioService.getAllProjects();
        if (!projects.isEmpty()) {
            sb.append("=== PROJECTS ===\n");
            projects.forEach(p -> {
                sb.append("- ").append(p.getTitle()).append(": ").append(p.getDescription());
                sb.append(" [Tech: ").append(p.getTechTags()).append("]\n");
            });
            sb.append("\n");
        }

        List<Experience> experiences = portfolioService.getAllExperience();
        if (!experiences.isEmpty()) {
            sb.append("=== EXPERIENCE ===\n");
            experiences.forEach(e -> sb.append("- ").append(e.getTitle())
                    .append(" at ").append(e.getOrganization())
                    .append(" (").append(e.getStartDate()).append(" - ")
                    .append(e.getEndDate() != null ? e.getEndDate() : "Present").append(")\n"));
            sb.append("\n");
        }

        return sb.toString();
    }
}
