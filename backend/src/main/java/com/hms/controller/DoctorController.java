package com.hms.controller;

import com.hms.entity.*;
import com.hms.repository.*;
import com.hms.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * DoctorController - public endpoints to browse doctors and departments.
 * Anyone (even unauthenticated) can view available doctors.
 */
@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
@CrossOrigin
public class DoctorController {

    private final DoctorRepository doctorRepository;
    private final DepartmentRepository departmentRepository;

    // List all active doctors
    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        return ResponseEntity.ok(doctorRepository.findByActiveTrue());
    }

    // Get doctors by department
    @GetMapping("/department/{deptId}")
    public ResponseEntity<List<Doctor>> byDepartment(@PathVariable Long deptId) {
        return ResponseEntity.ok(doctorRepository.findByDepartment_DepartmentId(deptId));
    }

    // Get a specific doctor's details
    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctor(@PathVariable Long id) {
        return ResponseEntity.ok(
                doctorRepository.findById(id)
                        .orElseThrow(() -> new ResourceNotFoundException("Doctor not found")));
    }

    // List all departments
    @GetMapping("/departments")
    public ResponseEntity<List<Department>> getDepartments() {
        return ResponseEntity.ok(departmentRepository.findAll());
    }
}
