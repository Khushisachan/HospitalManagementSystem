package com.hms.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.sql.Timestamp;
import java.time.LocalDate;

/**
 * MedicalRecord entity - complete history of a patient's health.
 * Stores lab reports, diagnoses, test results for long-term tracking.
 */
@Entity
@Table(name = "medical_records")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long recordId;

    private String recordType;          // e.g., "Blood Test", "X-Ray", "ECG"

    @Column(columnDefinition = "TEXT")
    private String description;         // detailed findings

    private String fileUrl;             // path to uploaded report file

    private LocalDate recordDate;

    @CreationTimestamp
    private Timestamp createdAt;

    // Many records belong to one patient
    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;
}
