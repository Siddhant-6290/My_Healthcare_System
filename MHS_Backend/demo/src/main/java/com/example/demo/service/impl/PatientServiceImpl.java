//package com.example.demo.service.impl;
//
//import com.example.demo.model.Patient;
//import com.example.demo.model.TestResult;
//import com.example.demo.repository.PatientRepository;
//import com.example.demo.repository.TestResultRepository;
//import com.example.demo.service.PatientService;
//import org.springframework.stereotype.Service;
//import java.util.List;
//
//@Service
//public class PatientServiceImpl implements PatientService {
//
//    private final PatientRepository patientRepository;
//    private final TestResultRepository testResultRepository;
//
//    public PatientServiceImpl(PatientRepository patientRepository,
//                              TestResultRepository testResultRepository) {
//        this.patientRepository = patientRepository;
//        this.testResultRepository = testResultRepository;
//    }
//
//    @Override
//    public Patient registerPatient(Patient patient) {
//        return patientRepository.save(patient);
//    }
//
//    @Override
//    public Patient updatePatient(Patient patient) {
//        return patientRepository.save(patient);
//    }
//
//    @Override
//    public void deletePatient(int id) {
//        patientRepository.deleteById(id);
//    }
//
//    @Override
//    public Patient getPatientById(int id) {
//        return patientRepository.findById(id).orElse(null);
//    }
//
//    @Override
//    public List<Patient> getAllPatients() {
//        return patientRepository.findAll();
//    }
//
//    @Override
//    public Patient getPatientByName(String name) {
//        return patientRepository.findByName(name).orElse(null);
//    }
//
//    @Override
//    public List<TestResult> getAllTestResultsByPatientName(String patientName) {
//        return testResultRepository.findByPatientName(patientName);
//    }
//}




package com.example.demo.service.impl;

import com.example.demo.model.Patient;
import com.example.demo.model.TestResult;
import com.example.demo.repository.PatientRepository;
import com.example.demo.repository.TestResultRepository;
import com.example.demo.service.PatientService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;
    private final TestResultRepository testResultRepository;

    public PatientServiceImpl(PatientRepository patientRepository,
                              TestResultRepository testResultRepository) {
        this.patientRepository = patientRepository;
        this.testResultRepository = testResultRepository;
    }

    @Override
    public Patient registerPatient(Patient patient, int userId) {
        patient.setUserId(userId);  // Set the userId
        return patientRepository.save(patient);
    }

    @Override
    public Patient updatePatient(Patient patient) {
        return patientRepository.save(patient);
    }

    @Override
    public void deletePatient(int id) {
        patientRepository.deleteById(id);
    }

    @Override
    public Patient getPatientById(int id) {
        return patientRepository.findById(id).orElse(null);
    }

    @Override
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    @Override
    public List<Patient> getPatientsByUserId(int userId) {
        return patientRepository.findByUserId(userId);
    }

    @Override
    public Patient getPatientByName(String name) {
        return patientRepository.findByName(name).orElse(null);
    }

    @Override
    public List<TestResult> getAllTestResultsByPatientName(String patientName) {
        return testResultRepository.findByPatientName(patientName);
    }
}