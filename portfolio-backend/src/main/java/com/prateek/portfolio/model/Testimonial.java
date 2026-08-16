package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "testimonials")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Testimonial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String role;

    private String company;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String quote;

    private String avatarUrl;

    @Column(nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;
}
