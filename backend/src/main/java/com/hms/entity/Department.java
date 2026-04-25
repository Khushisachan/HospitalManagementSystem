package com.hms.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/**
 * Department entity - e.g., Cardiology, Neurology, Orthopedics.
 * A department has many doctors working in it.
 */
@Entity
@Table(name = "departments")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long departmentId;

    @Column(unique = true, nullable = false)
    private String name;  // e.g., "Cardiology"

    private String description;

    // One department has many doctors
    @OneToMany(mappedBy = "department")
    private List<Doctor> doctors;
}
