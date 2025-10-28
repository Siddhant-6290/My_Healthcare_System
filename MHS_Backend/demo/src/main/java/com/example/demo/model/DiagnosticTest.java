package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.Set;

@Entity
@Data
@JsonIgnoreProperties({"appointments", "diagnosticCenters"})
public class DiagnosticTest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String testName;
    private double testPrice;
    private String normalValue;
    private String units;

    @ManyToMany(mappedBy = "diagnosticTests")
    private Set<Appointment> appointments;

    @ManyToMany
    @JoinTable(
            name = "test_center_mapping",
            joinColumns = @JoinColumn(name = "test_id"),
            inverseJoinColumns = @JoinColumn(name = "center_id")
    )
    private Set<DiagnosticCenter> diagnosticCenters;
}
