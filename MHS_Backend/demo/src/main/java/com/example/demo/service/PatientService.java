


package com.example.demo.service;

import com.example.demo.model.Patient;
import com.example.demo.model.TestResult;
import java.util.List;

public interface PatientService {
    Patient registerPatient(Patient patient, int userId);  // CHANGED: Add userId
    Patient updatePatient(Patient patient);
    void deletePatient(int id);
    Patient getPatientById(int id);
    List<Patient> getAllPatients();
    List<Patient> getPatientsByUserId(int userId);  // NEW
    Patient getPatientByName(String name);
    List<TestResult> getAllTestResultsByPatientName(String patientName);
}