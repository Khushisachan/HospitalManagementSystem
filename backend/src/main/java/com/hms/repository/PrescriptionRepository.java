package com.hms.repository;
import com.hms.entity.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByPatient_PatientId(Long patientId);
    Optional<Prescription> findByAppointment_AppointmentId(Long appointmentId);
}
