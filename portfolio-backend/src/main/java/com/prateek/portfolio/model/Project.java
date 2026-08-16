package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "projects")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String imageUrl;

    private String liveUrl;

    private String githubUrl;

    @Column(columnDefinition = "JSON")
    private String techTags; // JSON array: ["Angular", "Spring Boot", "MySQL"]

    private String category; // WEB, MOBILE, API, etc.

    @Builder.Default
    private Boolean featured = false;

    @Column(nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;
}
