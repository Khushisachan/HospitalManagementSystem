package com.hms.service.impl;

import com.hms.dto.request.LoginRequest;
import com.hms.dto.request.RegisterRequest;
import com.hms.entity.Patient;
import com.hms.entity.User;
import com.hms.entity.util.Role;
import com.hms.exception.ConflictException;
import com.hms.repository.PatientRepository;
import com.hms.repository.UserRepository;
import com.hms.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

/**
 * AuthServiceImpl - handles user registration and login.
 *
 * register(): saves a new user with encrypted password, creates profile
 * login():    authenticates credentials, generates JWT token
 */
@Service
@RequiredArgsConstructor
public class AuthServiceImpl {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public Map<String, Object> register(RegisterRequest request) {
        // Check if email already used
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException("Email already registered: " + request.getEmail());
        }

        // Build User entity with encrypted password
        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword())) // BCrypt hash
                .phone(request.getPhone())
                .role(request.getRole())
                .build();

        user = userRepository.save(user);

        // If registering as PATIENT, auto-create a patient profile
        if (request.getRole() == Role.PATIENT) {
            Patient patient = Patient.builder().user(user).build();
            patientRepository.save(patient);
        }

        String token = jwtService.generateToken(user);

        return Map.of(
                "message", "Registration successful",
                "token", token,
                "role", user.getRole().name(),
                "userId", user.getUserId()
        );
    }

    public Map<String, Object> login(LoginRequest request) {
        // AuthenticationManager handles credential verification (calls BCrypt compare internally)
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateToken(user);

        return Map.of(
                "token", token,
                "role", user.getRole().name(),
                "userId", user.getUserId(),
                "name", user.getFullName()
        );
    }
}
