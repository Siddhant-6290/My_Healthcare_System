//package com.example.demo.model;
//
//import jakarta.persistence.*;
//import lombok.Data;
//import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
//import java.util.Set;
//
//@Entity
//@Data
//@JsonIgnoreProperties({"appointments"})
//public class Patient {
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private int patientId;
//
//    private String name;
//    private String phoneNo;
//    private int age;
//    private String gender;
//
//    @OneToMany(mappedBy = "patient", cascade = CascadeType.ALL)
//    private Set<Appointment> appointments;
//}




package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.Set;

@Entity
@Data
@JsonIgnoreProperties({"appointments"})
public class Patient {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int patientId;

    private String name;
    private String phoneNo;
    private int age;
    private String gender;
    private int userId;  // NEW: Track which user created this patient

    @OneToMany(mappedBy = "patient", cascade = CascadeType.ALL)
    private Set<Appointment> appointments;
}



