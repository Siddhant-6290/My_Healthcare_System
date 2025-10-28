//package com.example.demo.repository;
//
//import com.example.demo.model.Patient;
//import org.springframework.data.jpa.repository.JpaRepository;
//import java.util.Optional;
//
//public interface PatientRepository extends JpaRepository<Patient, Integer> {
//    Optional<Patient> findByName(String name);
//}



package com.example.demo.repository;

import com.example.demo.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Integer> {
    Optional<Patient> findByName(String name);


    List<Patient> findByUserId(int userId);


    Optional<Patient> findByPatientIdAndUserId(int patientId, int userId);
}
