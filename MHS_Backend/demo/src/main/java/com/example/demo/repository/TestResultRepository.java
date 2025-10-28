package com.example.demo.repository;

import com.example.demo.model.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface TestResultRepository extends JpaRepository<TestResult, Integer> {
    List<TestResult> findByAppointmentId(int appointmentId);

    @Query("SELECT tr FROM TestResult tr WHERE tr.appointment.patient.name = :patientName")
    List<TestResult> findByPatientName(@Param("patientName") String patientName);
}