package com.prateek.portfolio.config;

import com.prateek.portfolio.model.*;
import com.prateek.portfolio.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepo;
    private final HeroSectionRepository heroRepo;
    private final AboutSectionRepository aboutRepo;
    private final SkillRepository skillRepo;
    private final ProjectRepository projectRepo;
    private final ExperienceRepository expRepo;
    private final TestimonialRepository testimonialRepo;
    private final ContactInfoRepository contactInfoRepo;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Seed admin user
        if (!userRepo.existsByUsername("admin")) {
            userRepo.save(User.builder()
                    .username("admin")
                    .passwordHash(passwordEncoder.encode("admin123"))
                    .role("ADMIN")
                    .build());
            log.info("✅ Default admin user created (username: admin, password: admin123)");
        }

        // Seed portfolio data only if hero section doesn't exist
        if (heroRepo.count() == 0) {
            seedPortfolioData();
            log.info("✅ Sample portfolio data seeded");
        }
    }

    private void seedPortfolioData() {
        // Hero Section
        heroRepo.save(HeroSection.builder()
                .greeting("Hello, I'm")
                .name("Prateek")
                .titles("[\"Full-Stack Developer\", \"Java Engineer\", \"Angular Specialist\"]")
                .subtitle("I build exceptional digital experiences with modern technologies")
                .cvUrl("#")
                .build());

        // About Section
        aboutRepo.save(AboutSection.builder()
                .bio("I'm a passionate full-stack developer with expertise in Java, Spring Boot, and Angular. I love creating elegant solutions to complex problems and building applications that make a difference.")
                .imageUrl("https://via.placeholder.com/400x400")
                .yearsExp(3)
                .projectsCount(15)
                .clientsCount(10)
                .build());

        // Skills
        String[][] skills = {
                {"Java", "BACKEND", "90"}, {"Spring Boot", "BACKEND", "85"},
                {"MySQL", "BACKEND", "80"}, {"REST APIs", "BACKEND", "88"},
                {"Angular", "FRONTEND", "85"}, {"TypeScript", "FRONTEND", "82"},
                {"HTML/CSS", "FRONTEND", "90"}, {"JavaScript", "FRONTEND", "85"},
                {"Git", "TOOLS", "85"}, {"Docker", "TOOLS", "70"},
                {"AWS", "TOOLS", "65"}, {"Maven", "TOOLS", "80"}
        };
        for (int i = 0; i < skills.length; i++) {
            skillRepo.save(Skill.builder()
                    .name(skills[i][0])
                    .category(skills[i][1])
                    .proficiency(Integer.parseInt(skills[i][2]))
                    .displayOrder(i)
                    .build());
        }

        // Projects
        projectRepo.save(Project.builder()
                .title("E-Commerce Platform")
                .description("A full-featured e-commerce application with product management, shopping cart, and payment integration.")
                .techTags("[\"Spring Boot\", \"Angular\", \"MySQL\", \"Stripe\"]")
                .category("WEB")
                .featured(true)
                .displayOrder(0)
                .build());

        projectRepo.save(Project.builder()
                .title("Task Management System")
                .description("A collaborative project management tool with real-time updates, kanban boards, and team analytics.")
                .techTags("[\"Java\", \"Angular\", \"WebSocket\", \"PostgreSQL\"]")
                .category("WEB")
                .featured(true)
                .displayOrder(1)
                .build());

        projectRepo.save(Project.builder()
                .title("Weather Dashboard API")
                .description("A RESTful microservice providing weather data aggregation from multiple sources with caching.")
                .techTags("[\"Spring Boot\", \"Redis\", \"Docker\", \"REST\"]")
                .category("API")
                .featured(false)
                .displayOrder(2)
                .build());

        // Experience
        expRepo.save(Experience.builder()
                .type("WORK")
                .title("Full-Stack Developer")
                .organization("Tech Solutions Inc.")
                .location("Bangalore, India")
                .startDate(LocalDate.of(2023, 6, 1))
                .description("Building enterprise web applications using Java, Spring Boot, and Angular. Leading frontend architecture decisions and mentoring junior developers.")
                .displayOrder(0)
                .build());

        expRepo.save(Experience.builder()
                .type("EDUCATION")
                .title("B.Tech in Computer Science")
                .organization("XYZ University")
                .location("India")
                .startDate(LocalDate.of(2019, 8, 1))
                .endDate(LocalDate.of(2023, 5, 1))
                .description("Graduated with honors. Focused on software engineering, data structures, and web technologies.")
                .displayOrder(1)
                .build());

        // Testimonials
        testimonialRepo.save(Testimonial.builder()
                .name("John Doe")
                .role("Project Manager")
                .company("Tech Solutions Inc.")
                .quote("Prateek is an exceptional developer who consistently delivers high-quality code. His attention to detail and problem-solving skills are outstanding.")
                .displayOrder(0)
                .build());

        testimonialRepo.save(Testimonial.builder()
                .name("Jane Smith")
                .role("Senior Developer")
                .company("Digital Agency")
                .quote("Working with Prateek was a great experience. He quickly grasps complex requirements and translates them into elegant technical solutions.")
                .displayOrder(1)
                .build());

        // Contact Info
        contactInfoRepo.save(ContactInfo.builder()
                .email("prateek@example.com")
                .phone("+91 9876543210")
                .location("Bangalore, India")
                .socialLinks("{\"github\": \"https://github.com/prateek\", \"linkedin\": \"https://linkedin.com/in/prateek\", \"twitter\": \"https://twitter.com/prateek\"}")
                .build());
    }
}
