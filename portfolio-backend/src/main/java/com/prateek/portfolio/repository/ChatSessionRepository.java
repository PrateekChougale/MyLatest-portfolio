package com.prateek.portfolio.repository;

import com.prateek.portfolio.model.ChatSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatSessionRepository extends JpaRepository<ChatSession, Long> {
    List<ChatSession> findByVisitorIdOrderByStartedAtDesc(Long visitorId);
    List<ChatSession> findAllByOrderByLastMessageAtDesc();
}
