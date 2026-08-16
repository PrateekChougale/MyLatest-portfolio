package com.prateek.portfolio.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "contact_info")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContactInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    private String phone;

    private String location;

    @Column(columnDefinition = "JSON")
    private String socialLinks; // JSON: {"github": "...", "linkedin": "...", "twitter": "..."}
}
