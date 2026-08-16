package com.prateek.portfolio.service;

import com.prateek.portfolio.model.Visitor;
import com.prateek.portfolio.repository.VisitorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class VisitorService {

    private final VisitorRepository visitorRepo;

    public Visitor registerVisitor(String name, String phone) {
        // Check if visitor with same phone already exists
        Optional<Visitor> existing = visitorRepo.findByPhone(phone);
        if (existing.isPresent()) {
            // Same person returning — increment visit count
            Visitor visitor = existing.get();
            visitor.setVisitCount(visitor.getVisitCount() + 1);
            visitor.setLastVisitedAt(LocalDateTime.now());
            return visitorRepo.save(visitor);
        }

        // New visitor
        Visitor visitor = Visitor.builder()
                .name(name)
                .phone(phone)
                .visitCount(1)
                .firstVisitedAt(LocalDateTime.now())
                .lastVisitedAt(LocalDateTime.now())
                .build();
        return visitorRepo.save(visitor);
    }

    public Optional<Visitor> recordVisit(Long visitorId) {
        return visitorRepo.findById(visitorId).map(visitor -> {
            visitor.setVisitCount(visitor.getVisitCount() + 1);
            visitor.setLastVisitedAt(LocalDateTime.now());
            return visitorRepo.save(visitor);
        });
    }

    public List<Visitor> getAllVisitors() {
        return visitorRepo.findAll();
    }

    public Map<String, Object> getVisitorStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalVisitors", visitorRepo.count());
        stats.put("totalVisits", visitorRepo.totalVisits());
        stats.put("visitorsToday", visitorRepo.countVisitorsSince(
                LocalDate.now().atStartOfDay()));
        return stats;
    }

    public void deleteVisitor(Long id) {
        visitorRepo.deleteById(id);
    }
}
