package com.example.demo.repository;

import com.example.demo.model.DiagnosticCenter;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface DiagnosticCenterRepository extends JpaRepository<DiagnosticCenter, Integer> {
    Optional<DiagnosticCenter> findByName(String name);
}