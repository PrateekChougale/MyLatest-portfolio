package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "hero_section")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HeroSection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String greeting;

    private String name;

    @Column(columnDefinition = "JSON")
    private String titles; // JSON array: ["Full-Stack Developer", "Java Engineer"]

    @Column(columnDefinition = "TEXT")
    private String subtitle;

    private String cvUrl;
}
