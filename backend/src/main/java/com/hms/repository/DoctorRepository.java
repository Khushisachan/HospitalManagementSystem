package com.hms.repository;

import com.hms.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    List<Doctor> findByDepartment_DepartmentId(Long departmentId); // doctors in a department
    List<Doctor> findByActiveTrue();                                // only active doctors
    Optional<Doctor> findByUser_UserId(Long userId);               // doctor by user account
}
