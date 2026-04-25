package com.hms.entity;

import com.hms.entity.util.Gender;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

/**
 * Doctor entity - stores professional details of a doctor.
 * Linked 1-to-1 with User (who handles login/auth).
 * Linked to Department (which department they work in).
 * Has many Appointments.
 */
@Entity
@Table(name = "doctors")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long doctorId;

    private String specialization;    // e.g., "Cardiologist"
    private String qualification;     // e.g., "MBBS, MD"
    private Integer experienceYears;
    private String consultationFee;   // in INR
    private String availableDays;     // e.g., "MON,WED,FRI"
    private String availableTime;     // e.g., "09:00 - 13:00"

    @Enumerated(EnumType.STRING)
    private Gender gender;

    private boolean active = true;    // admin can deactivate a doctor

    // Each doctor is linked to exactly one user account
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Each doctor belongs to one department
    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    // A doctor has many appointments
    @OneToMany(mappedBy = "doctor")
    private List<Appointment> appointments;

    // A doctor writes many prescriptions
    @OneToMany(mappedBy = "doctor")
    private List<Prescription> prescriptions;
}
