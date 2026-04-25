package com.hms.repository;

import com.hms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

// Spring auto-generates all SQL for findById, findAll, save, delete, etc.
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email); // used during login
    boolean existsByEmail(String email);       // check if email already registered
}
