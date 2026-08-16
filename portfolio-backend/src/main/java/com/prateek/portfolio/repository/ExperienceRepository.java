package com.prateek.portfolio.repository;

import com.prateek.portfolio.model.Experience;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExperienceRepository extends JpaRepository<Experience, Long> {
    List<Experience> findAllByOrderByDisplayOrderAsc();
    List<Experience> findByTypeOrderByDisplayOrderAsc(String type);
}
