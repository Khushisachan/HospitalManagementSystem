package com.hms.repository;

import com.hms.entity.Appointment;
import com.hms.entity.util.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Get all appointments for a specific patient
    List<Appointment> findByPatient_PatientId(Long patientId);

    // Get all appointments for a specific doctor
    List<Appointment> findByDoctor_DoctorId(Long doctorId);

    // Get appointments by status (e.g., all PENDING)
    List<Appointment> findByStatus(AppointmentStatus status);

    // Check if doctor already has an appointment at that date and time (prevent double booking)
    boolean existsByDoctor_DoctorIdAndAppointmentDateAndAppointmentTime(
            Long doctorId, LocalDate date, java.time.LocalTime time);

    // Count total appointments today (for dashboard analytics)
    @Query("SELECT COUNT(a) FROM Appointment a WHERE a.appointmentDate = :today")
    long countTodaysAppointments(@Param("today") LocalDate today);

    // Get appointments for a doctor on a specific date
    List<Appointment> findByDoctor_DoctorIdAndAppointmentDate(Long doctorId, LocalDate date);
}
