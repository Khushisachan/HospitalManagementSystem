package com.hms.controller;

import com.hms.entity.*;
import com.hms.entity.util.Role;
import com.hms.exception.*;
import com.hms.repository.*;
import com.hms.security.HmsUserDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;

/**
 * AdminController - ADMIN only endpoints.
 * Add doctors, departments, view analytics (dashboard stats).
 * Protected by .requestMatchers("/api/admin/**").hasRole("ADMIN") in SecurityConfig.
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin
public class AdminController {

    private final DoctorRepository doctorRepository;
    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;
    private final PasswordEncoder passwordEncoder;

    // Add a new department
    @PostMapping("/departments")
    public ResponseEntity<Department> addDepartment(@RequestBody Department dept) {
        if (departmentRepository.existsByName(dept.getName())) {
            throw new ConflictException("Department already exists: " + dept.getName());
        }
        return ResponseEntity.ok(departmentRepository.save(dept));
    }

    // Add a new doctor (admin creates user + doctor profile)
    @PostMapping("/doctors")
    public ResponseEntity<Doctor> addDoctor(@RequestBody Map<String, Object> body) {
        String email = body.get("email").toString();
        if (userRepository.existsByEmail(email)) {
            throw new ConflictException("Email already in use");
        }

        User user = User.builder()
                .fullName(body.get("fullName").toString())
                .email(email)
                .password(passwordEncoder.encode(body.get("password").toString()))
                .phone(body.get("phone").toString())
                .role(Role.DOCTOR)
                .build();
        user = userRepository.save(user);

        Department dept = departmentRepository.findById(
                Long.parseLong(body.get("departmentId").toString()))
                .orElseThrow(() -> new ResourceNotFoundException("Department not found"));

        Doctor doctor = Doctor.builder()
                .user(user)
                .department(dept)
                .specialization(body.get("specialization").toString())
                .qualification(body.get("qualification").toString())
                .consultationFee(body.get("consultationFee").toString())
                .availableDays(body.get("availableDays").toString())
                .availableTime(body.get("availableTime").toString())
                .active(true)
                .build();

        return ResponseEntity.ok(doctorRepository.save(doctor));
    }

    // Deactivate a doctor (soft delete)
    @PutMapping("/doctors/{id}/deactivate")
    public ResponseEntity<String> deactivateDoctor(@PathVariable Long id) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));
        doctor.setActive(false);
        doctorRepository.save(doctor);
        return ResponseEntity.ok("Doctor deactivated");
    }

    // Dashboard analytics
    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() {
        long totalPatients = patientRepository.count();
        long totalDoctors = doctorRepository.count();
        long totalAppointments = appointmentRepository.count();
        long todayAppointments = appointmentRepository.countTodaysAppointments(LocalDate.now());

        return ResponseEntity.ok(Map.of(
                "totalPatients", totalPatients,
                "totalDoctors", totalDoctors,
                "totalAppointments", totalAppointments,
                "todayAppointments", todayAppointments
        ));
    }
}
