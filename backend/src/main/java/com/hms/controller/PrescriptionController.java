package com.hms.controller;

import com.hms.dto.request.PrescriptionRequest;
import com.hms.entity.*;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * PrescriptionController - doctor writes prescriptions after appointments.
 * Patient can view all their prescriptions.
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin
public class PrescriptionController {

    private final PrescriptionRepository prescriptionRepository;
    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;

    // DOCTOR writes a prescription
    @PostMapping("/doctor/prescriptions/write")
    public ResponseEntity<Prescription> write(
            @RequestBody PrescriptionRequest req,
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = (User) userDetails;

        Appointment appointment = appointmentRepository.findById(req.getAppointmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found"));

        Doctor doctor = doctorRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found"));

        Prescription prescription = Prescription.builder()
                .appointment(appointment)
                .doctor(doctor)
                .patient(appointment.getPatient())
                .medicines(req.getMedicines())
                .diagnosis(req.getDiagnosis())
                .instructions(req.getInstructions())
                .followUpDate(req.getFollowUpDate())
                .build();

        return ResponseEntity.ok(prescriptionRepository.save(prescription));
    }

    // PATIENT views their prescriptions
    @GetMapping("/patient/prescriptions")
    public ResponseEntity<List<Prescription>> myPrescriptions(
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = (User) userDetails;
        Patient patient = patientRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));

        return ResponseEntity.ok(prescriptionRepository.findByPatient_PatientId(patient.getPatientId()));
    }
}
