package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "skills")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Skill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category; // FRONTEND, BACKEND, TOOLS

    private String icon; // Icon class or URL

    private Integer proficiency; // 0-100

    @Column(nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;
}
