package com.hms.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class AppointmentRequest {
    @NotNull(message = "Doctor ID required")
    private Long doctorId;

    @NotNull(message = "Appointment date required")
    private LocalDate appointmentDate;

    @NotNull(message = "Appointment time required")
    private LocalTime appointmentTime;

    @NotBlank(message = "Reason for visit required")
    private String reasonForVisit;
}
