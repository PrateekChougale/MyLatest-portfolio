package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "about_section")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AboutSection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String bio;

    private String imageUrl;

    private Integer yearsExp;

    private Integer projectsCount;

    private Integer clientsCount;
}
