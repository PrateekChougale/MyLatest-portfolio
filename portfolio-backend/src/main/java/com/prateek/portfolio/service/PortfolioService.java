package com.prateek.portfolio.service;

import com.prateek.portfolio.model.*;
import com.prateek.portfolio.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PortfolioService {

    private final HeroSectionRepository heroRepo;
    private final AboutSectionRepository aboutRepo;
    private final SkillRepository skillRepo;
    private final ProjectRepository projectRepo;
    private final ExperienceRepository expRepo;
    private final TestimonialRepository testimonialRepo;
    private final ContactInfoRepository contactInfoRepo;
    private final ContactMessageRepository messageRepo;

    // ─── Hero ───
    public Optional<HeroSection> getHero() {
        return heroRepo.findAll().stream().findFirst();
    }

    public HeroSection saveHero(HeroSection hero) {
        // Always update the single hero record
        heroRepo.findAll().stream().findFirst().ifPresent(existing -> hero.setId(existing.getId()));
        return heroRepo.save(hero);
    }

    // ─── About ───
    public Optional<AboutSection> getAbout() {
        return aboutRepo.findAll().stream().findFirst();
    }

    public AboutSection saveAbout(AboutSection about) {
        aboutRepo.findAll().stream().findFirst().ifPresent(existing -> about.setId(existing.getId()));
        return aboutRepo.save(about);
    }

    // ─── Skills ───
    public List<Skill> getAllSkills() {
        return skillRepo.findAllByOrderByDisplayOrderAsc();
    }

    public Skill saveSkill(Skill skill) {
        return skillRepo.save(skill);
    }

    public void deleteSkill(Long id) {
        skillRepo.deleteById(id);
    }

    // ─── Projects ───
    public List<Project> getAllProjects() {
        return projectRepo.findAllByOrderByDisplayOrderAsc();
    }

    public Project saveProject(Project project) {
        return projectRepo.save(project);
    }

    public void deleteProject(Long id) {
        projectRepo.deleteById(id);
    }

    // ─── Experience ───
    public List<Experience> getAllExperience() {
        return expRepo.findAllByOrderByDisplayOrderAsc();
    }

    public Experience saveExperience(Experience exp) {
        return expRepo.save(exp);
    }

    public void deleteExperience(Long id) {
        expRepo.deleteById(id);
    }

    // ─── Testimonials ───
    public List<Testimonial> getAllTestimonials() {
        return testimonialRepo.findAllByOrderByDisplayOrderAsc();
    }

    public Testimonial saveTestimonial(Testimonial testimonial) {
        return testimonialRepo.save(testimonial);
    }

    public void deleteTestimonial(Long id) {
        testimonialRepo.deleteById(id);
    }

    // ─── Contact Info ───
    public Optional<ContactInfo> getContactInfo() {
        return contactInfoRepo.findAll().stream().findFirst();
    }

    public ContactInfo saveContactInfo(ContactInfo info) {
        contactInfoRepo.findAll().stream().findFirst().ifPresent(existing -> info.setId(existing.getId()));
        return contactInfoRepo.save(info);
    }

    // ─── Contact Messages ───
    public ContactMessage saveMessage(ContactMessage message) {
        return messageRepo.save(message);
    }

    public List<ContactMessage> getAllMessages() {
        return messageRepo.findAllByOrderByCreatedAtDesc();
    }

    public void markMessageRead(Long id) {
        messageRepo.findById(id).ifPresent(msg -> {
            msg.setIsRead(true);
            messageRepo.save(msg);
        });
    }

    public void deleteMessage(Long id) {
        messageRepo.deleteById(id);
    }

    public long getUnreadMessageCount() {
        return messageRepo.countByIsReadFalse();
    }
}
