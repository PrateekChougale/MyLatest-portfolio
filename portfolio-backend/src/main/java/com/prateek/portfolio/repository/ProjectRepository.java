package com.prateek.portfolio.repository;

import com.prateek.portfolio.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findAllByOrderByDisplayOrderAsc();
    List<Project> findByCategoryOrderByDisplayOrderAsc(String category);
    List<Project> findByFeaturedTrueOrderByDisplayOrderAsc();
}
