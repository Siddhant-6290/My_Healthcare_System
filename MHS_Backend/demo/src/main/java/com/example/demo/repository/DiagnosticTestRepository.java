package com.example.demo.repository;

import com.example.demo.model.DiagnosticTest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface DiagnosticTestRepository extends JpaRepository<DiagnosticTest, Integer> {
    List<DiagnosticTest> findByTestNameContaining(String testName);

    @Query("SELECT t FROM DiagnosticTest t JOIN t.diagnosticCenters c WHERE c.id = :centerId")
    List<DiagnosticTest> findByDiagnosticCenterId(@Param("centerId") int centerId);
}