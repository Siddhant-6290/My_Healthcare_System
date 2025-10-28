package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;
import java.util.Set;

@Entity
@Data
@JsonIgnoreProperties({"testResult"})
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private LocalDate appointmentDate;

    @Enumerated(EnumType.STRING)
    private ApprovalStatus approvalStatus = ApprovalStatus.PENDING;

    @ManyToMany
    @JoinTable(
            name = "appointment_tests",
            joinColumns = @JoinColumn(name = "appointment_id"),
            inverseJoinColumns = @JoinColumn(name = "test_id")
    )
    private Set<DiagnosticTest> diagnosticTests;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "center_id")
    private DiagnosticCenter diagnosticCenter;

    @OneToMany(mappedBy = "appointment", cascade = CascadeType.ALL)
    private Set<TestResult> testResult;
}