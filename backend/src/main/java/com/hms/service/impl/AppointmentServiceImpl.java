package com.hms.service.impl;

import com.hms.dto.request.AppointmentRequest;
import com.hms.entity.*;
import com.hms.entity.util.AppointmentStatus;
import com.hms.exception.ConflictException;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * AppointmentServiceImpl - manages the entire appointment lifecycle.
 *
 * bookAppointment(): validates no slot conflict, creates appointment
 * confirmAppointment(): doctor/admin confirms a pending appointment
 * completeAppointment(): marks appointment as done
 * cancelAppointment(): patient or admin cancels
 * getMyAppointments(): patient views their bookings
 * getDoctorAppointments(): doctor views their schedule
 */
@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final EmailServiceImpl emailService;

    @Transactional
    public Appointment bookAppointment(AppointmentRequest request, Long userId) {

        // Load patient profile by userId
        Patient patient = patientRepository.findByUser_UserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found"));

        // Load doctor
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));

        if (!doctor.isActive()) {
            throw new IllegalArgumentException("This doctor is not currently available");
        }

        // PREVENT DOUBLE BOOKING: check if doctor already has appointment at same date+time
        boolean slotTaken = appointmentRepository
                .existsByDoctor_DoctorIdAndAppointmentDateAndAppointmentTime(
                        request.getDoctorId(),
                        request.getAppointmentDate(),
                        request.getAppointmentTime()
                );

        if (slotTaken) {
            throw new ConflictException("This time slot is already booked for the doctor");
        }

        // Create appointment with PENDING status (doctor will confirm)
        Appointment appointment = Appointment.builder()
                .patient(patient)
                .doctor(doctor)
                .appointmentDate(request.getAppointmentDate())
                .appointmentTime(request.getAppointmentTime())
                .reasonForVisit(request.getReasonForVisit())
                .status(AppointmentStatus.PENDING)
                .build();

        appointment = appointmentRepository.save(appointment);

        // Send confirmation email to patient
        try {
            emailService.sendAppointmentConfirmation(appointment);
        } catch (Exception e) {
            // Email failure should not fail the booking
            System.err.println("Email failed: " + e.getMessage());
        }

        return appointment;
    }

    @Transactional
    public Appointment updateStatus(Long appointmentId, AppointmentStatus newStatus) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));

        // Business rule: can't confirm a cancelled appointment
        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            throw new ConflictException("Cannot update a cancelled appointment");
        }

        appointment.setStatus(newStatus);
        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getPatientAppointments(Long userId) {
        Patient patient = patientRepository.findByUser_UserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));
        return appointmentRepository.findByPatient_PatientId(patient.getPatientId());
    }

    public List<Appointment> getDoctorAppointments(Long userId) {
        Doctor doctor = doctorRepository.findByUser_UserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));
        return appointmentRepository.findByDoctor_DoctorId(doctor.getDoctorId());
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
}
