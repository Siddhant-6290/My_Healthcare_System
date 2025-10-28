package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;
import java.util.Set;

@Entity
@Data
@JsonIgnoreProperties({"tests"})
public class DiagnosticCenter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private String contactNo;
    private String address;
    private String contactEmail;

    @ElementCollection
    private List<String> servicesOffered;

    @ManyToMany(mappedBy = "diagnosticCenters")
    private Set<DiagnosticTest> tests;
}
