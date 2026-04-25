package com.hms.entity;

import com.hms.entity.util.Gender;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

/**
 * Patient entity - stores personal/medical details of a patient.
 * Linked 1-to-1 with User (login/auth).
 * Has many Appointments and MedicalRecords.
 */
@Entity
@Table(name = "patients")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long patientId;

    private LocalDate dateOfBirth;
    private String bloodGroup;          // e.g., "O+"
    private String address;
    private String emergencyContact;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    // 1-to-1 with User account
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    // A patient has many appointments
    @OneToMany(mappedBy = "patient", cascade = CascadeType.ALL)
    private List<Appointment> appointments;

    // A patient has many medical records
    @OneToMany(mappedBy = "patient", cascade = CascadeType.ALL)
    private List<MedicalRecord> medicalRecords;
}
