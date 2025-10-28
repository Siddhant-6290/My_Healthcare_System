package com.example.demo.repository;

import com.example.demo.model.Appointment;
import com.example.demo.model.ApprovalStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {
    List<Appointment> findByPatientPatientId(int patientId);
    List<Appointment> findByApprovalStatus(ApprovalStatus status);
    List<Appointment> findByDiagnosticCenterId(int centerId);

    @Query("SELECT a FROM Appointment a WHERE a.patient.name = :patientName")
    List<Appointment> findByPatientName(@Param("patientName") String patientName);
}