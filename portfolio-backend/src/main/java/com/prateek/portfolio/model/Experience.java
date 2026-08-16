package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "experience")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String type; // WORK or EDUCATION

    @Column(nullable = false)
    private String title; // Job title or Degree

    @Column(nullable = false)
    private String organization; // Company or Institution

    private String location;

    private LocalDate startDate;

    private LocalDate endDate; // null = present

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;
}
