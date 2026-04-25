package com.hms.entity;

import com.hms.entity.util.AppointmentStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Appointment entity - the core of HMS.
 * Links a Patient with a Doctor on a specific date and time.
 * Status flows: PENDING -> CONFIRMED -> COMPLETED (or CANCELLED anytime).
 */
@Entity
@Table(name = "appointments")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long appointmentId;

    private LocalDate appointmentDate;

    private LocalTime appointmentTime;

    private String reasonForVisit;   // why the patient is visiting

    private String notes;            // doctor adds notes after visit

    @Enumerated(EnumType.STRING)
    private AppointmentStatus status;  // PENDING, CONFIRMED, COMPLETED, CANCELLED

    @CreationTimestamp
    private Timestamp bookedAt;

    // Many appointments belong to one patient
    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;

    // Many appointments belong to one doctor
    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    // After appointment is done, a prescription may be created
    @OneToOne(mappedBy = "appointment", cascade = CascadeType.ALL)
    private Prescription prescription;
}
