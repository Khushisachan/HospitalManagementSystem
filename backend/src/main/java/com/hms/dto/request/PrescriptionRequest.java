package com.hms.dto.request;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PrescriptionRequest {
    private Long appointmentId;
    private Long patientId;
    @NotBlank private String medicines;
    @NotBlank private String diagnosis;
    private String instructions;
    private String followUpDate;
}
