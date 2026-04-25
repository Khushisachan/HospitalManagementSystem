package com.hms.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.sql.Timestamp;
import java.util.List;

/**
 * Prescription entity - written by a doctor after an appointment.
 * Contains list of medicines, dosage, and special instructions.
 * Linked 1-to-1 with Appointment and many-to-one with Doctor and Patient.
 */
@Entity
@Table(name = "prescriptions")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Prescription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long prescriptionId;

    @Column(columnDefinition = "TEXT")
    private String medicines;          // "Paracetamol 500mg twice daily, ..."

    @Column(columnDefinition = "TEXT")
    private String instructions;       // "Drink plenty of water, rest for 3 days"

    @Column(columnDefinition = "TEXT")
    private String diagnosis;          // doctor's diagnosis

    private String followUpDate;       // when patient should visit again

    @CreationTimestamp
    private Timestamp prescribedAt;

    // 1-to-1 with Appointment
    @OneToOne
    @JoinColumn(name = "appointment_id")
    private Appointment appointment;

    // The doctor who wrote this prescription
    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    // The patient this prescription is for
    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
}
