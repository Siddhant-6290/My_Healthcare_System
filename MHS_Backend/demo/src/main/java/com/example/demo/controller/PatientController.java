//package com.example.demo.controller;
//
//import com.example.demo.model.Patient;
//import com.example.demo.model.TestResult;
//import com.example.demo.service.PatientService;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/patients")
//
//public class PatientController {
//
//    private final PatientService patientService;
//
//    public PatientController(PatientService patientService) {
//        this.patientService = patientService;
//    }
//
//    @PostMapping
//    public ResponseEntity<Patient> registerPatient(@RequestBody Patient patient) {
//        return ResponseEntity.ok(patientService.registerPatient(patient));
//    }
//
//    @PutMapping("/{id}")
//    public ResponseEntity<Patient> updatePatient(@PathVariable int id, @RequestBody Patient patient) {
//        patient.setPatientId(id);
//        return ResponseEntity.ok(patientService.updatePatient(patient));
//    }
//
//    @DeleteMapping("/{id}")
//    public ResponseEntity<Void> deletePatient(@PathVariable int id) {
//        patientService.deletePatient(id);
//        return ResponseEntity.noContent().build();
//    }
//
//    @GetMapping("/{id}")
//    public ResponseEntity<Patient> getPatientById(@PathVariable int id) {
//        Patient patient = patientService.getPatientById(id);
//        return patient != null ? ResponseEntity.ok(patient) : ResponseEntity.notFound().build();
//    }
//
//    @GetMapping
//    public ResponseEntity<List<Patient>> getAllPatients() {
//        return ResponseEntity.ok(patientService.getAllPatients());
//    }
//
//    @GetMapping("/search")
//    public ResponseEntity<Patient> getPatientByName(@RequestParam String name) {
//        Patient patient = patientService.getPatientByName(name);
//        return patient != null ? ResponseEntity.ok(patient) : ResponseEntity.notFound().build();
//    }
//
//    @GetMapping("/results")
//    public ResponseEntity<List<TestResult>> getTestResults(@RequestParam String patientName) {
//        return ResponseEntity.ok(patientService.getAllTestResultsByPatientName(patientName));
//    }
//}



package com.example.demo.controller;

import com.example.demo.model.Patient;
import com.example.demo.model.TestResult;
import com.example.demo.service.PatientService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

//    @PostMapping
//    public ResponseEntity<Patient> registerPatient(
//            @RequestBody Patient patient,
//            @RequestHeader("userId") int userId) {  // Get userId from header
//        return ResponseEntity.ok(patientService.registerPatient(patient, userId));
//    }

    @PutMapping("/{id}")
    public ResponseEntity<Patient> updatePatient(@PathVariable int id, @RequestBody Patient patient) {
        patient.setPatientId(id);
        return ResponseEntity.ok(patientService.updatePatient(patient));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePatient(@PathVariable int id) {
        patientService.deletePatient(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(@PathVariable int id) {
        Patient patient = patientService.getPatientById(id);
        return patient != null ? ResponseEntity.ok(patient) : ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {
        return ResponseEntity.ok(patientService.getAllPatients());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Patient>> getPatientsByUserId(@PathVariable int userId) {
        return ResponseEntity.ok(patientService.getPatientsByUserId(userId));
    }

    @GetMapping("/search")
    public ResponseEntity<Patient> getPatientByName(@RequestParam String name) {
        Patient patient = patientService.getPatientByName(name);
        return patient != null ? ResponseEntity.ok(patient) : ResponseEntity.notFound().build();
    }

    @GetMapping("/results")
    public ResponseEntity<List<TestResult>> getTestResults(@RequestParam String patientName) {
        return ResponseEntity.ok(patientService.getAllTestResultsByPatientName(patientName));
    }

    @PostMapping
    public ResponseEntity<Patient> registerPatient(
            @RequestBody Patient patient,
            @RequestHeader(value = "userId", required = false) Integer userId) {

        // If userId not in header, try to get from patient object or use default
        if (userId == null && patient.getUserId() > 0) {
            return ResponseEntity.ok(patientService.registerPatient(patient, patient.getUserId()));
        }

        if (userId == null) {
            userId = 1; // Default to 1 if not provided (for testing)
        }

        return ResponseEntity.ok(patientService.registerPatient(patient, userId));
    }
}