package com.prateek.portfolio.repository;

import com.prateek.portfolio.model.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.Optional;
import java.time.LocalDateTime;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {
    Optional<Visitor> findByPhone(String phone);

    @Query("SELECT COUNT(v) FROM Visitor v WHERE v.firstVisitedAt >= :since")
    long countVisitorsSince(LocalDateTime since);

    @Query("SELECT COALESCE(SUM(v.visitCount), 0) FROM Visitor v")
    long totalVisits();
}
