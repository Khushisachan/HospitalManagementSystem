package com.hms.controller;

import com.hms.entity.*;
import com.hms.exception.ResourceNotFoundException;
import com.hms.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * PatientController - patient profile and medical records endpoints.
 */
@RestController
@RequestMapping("/api/patient")
@RequiredArgsConstructor
@CrossOrigin
public class PatientController {

    private final PatientRepository patientRepository;
    private final MedicalRecordRepository medicalRecordRepository;

    // Get patient profile
    @GetMapping("/profile")
    public ResponseEntity<Patient> getProfile(
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = (User) userDetails;
        Patient patient = patientRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found"));
        return ResponseEntity.ok(patient);
    }

    // Update patient profile
    @PutMapping("/profile")
    public ResponseEntity<Patient> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> body) {
        User user = (User) userDetails;
        Patient patient = patientRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found"));

        if (body.containsKey("bloodGroup"))       patient.setBloodGroup(body.get("bloodGroup"));
        if (body.containsKey("address"))           patient.setAddress(body.get("address"));
        if (body.containsKey("emergencyContact"))  patient.setEmergencyContact(body.get("emergencyContact"));

        return ResponseEntity.ok(patientRepository.save(patient));
    }

    // Get patient's medical records
    @GetMapping("/medical-records")
    public ResponseEntity<List<MedicalRecord>> getMedicalRecords(
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = (User) userDetails;
        Patient patient = patientRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));
        return ResponseEntity.ok(
                medicalRecordRepository.findByPatient_PatientId(patient.getPatientId()));
    }
}
