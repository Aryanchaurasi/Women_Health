package com.shecare.repository;

import com.shecare.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    Optional<Doctor> findByUsername(String username);
    Optional<Doctor> findByEmail(String email);
    Boolean existsByUsername(String username);
    Boolean existsByEmail(String email);
    Boolean existsByLicenseNumber(String licenseNumber);
    List<Doctor> findBySpecializationAndIsAvailableTrue(String specialization);
    List<Doctor> findByIsAvailableTrue();
}