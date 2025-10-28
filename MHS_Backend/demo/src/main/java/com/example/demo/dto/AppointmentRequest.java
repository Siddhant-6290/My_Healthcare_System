package com.example.demo.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.Set;

@Data
public class AppointmentRequest {
    private LocalDate appointmentDate;
    private int patientId;
    private int diagnosticCenterId;
    private Set<Integer> testIds;
}