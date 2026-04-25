package com.hms.controller;

import com.hms.dto.request.AppointmentRequest;
import com.hms.entity.Appointment;
import com.hms.entity.util.AppointmentStatus;
import com.hms.service.impl.AppointmentServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.hms.repository.UserRepository;
import com.hms.entity.User;

import java.util.List;

/**
 * AppointmentController - REST endpoints for appointment management.
 *
 * @AuthenticationPrincipal UserDetails userDetails  <- Spring injects the logged-in user
 * from the JWT filter's SecurityContext automatically.
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin
public class AppointmentController {

    private final AppointmentServiceImpl appointmentService;
    private final UserRepository userRepository;

    // PATIENT books an appointment
    @PostMapping("/patient/appointments/book")
    public ResponseEntity<Appointment> book(
            @RequestBody @Valid AppointmentRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = (User) userDetails;
        return ResponseEntity.ok(appointmentService.bookAppointment(request, user.getUserId()));
    }

    // PATIENT views their own appointments
    @GetMapping("/patient/appointments/my")
    public ResponseEntity<List<Appointment>> myAppointments(
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = (User) userDetails;
        return ResponseEntity.ok(appointmentService.getPatientAppointments(user.getUserId()));
    }

    // DOCTOR views their schedule
    @GetMapping("/doctor/appointments/my")
    public ResponseEntity<List<Appointment>> doctorAppointments(
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = (User) userDetails;
        return ResponseEntity.ok(appointmentService.getDoctorAppointments(user.getUserId()));
    }

    // ADMIN or DOCTOR updates appointment status
    @PutMapping("/doctor/appointments/{id}/status")
    public ResponseEntity<Appointment> updateStatus(
            @PathVariable Long id,
            @RequestParam AppointmentStatus status) {
        return ResponseEntity.ok(appointmentService.updateStatus(id, status));
    }

    // ADMIN views all appointments
    @GetMapping("/admin/appointments")
    public ResponseEntity<List<Appointment>> allAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    // PATIENT cancels their appointment
    @PutMapping("/patient/appointments/{id}/cancel")
    public ResponseEntity<Appointment> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.updateStatus(id, AppointmentStatus.CANCELLED));
    }
}
