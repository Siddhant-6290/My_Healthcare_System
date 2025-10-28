package com.example.demo.controller;

import com.example.demo.model.TestResult;
import com.example.demo.service.TestResultService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/test-results")

public class TestResultController {

    private final TestResultService testResultService;

    public TestResultController(TestResultService testResultService) {
        this.testResultService = testResultService;
    }

    @PostMapping
    public ResponseEntity<TestResult> addTestResult(@RequestBody TestResult testResult) {
        return ResponseEntity.ok(testResultService.addTestResult(testResult));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TestResult> updateTestResult(@PathVariable int id, @RequestBody TestResult testResult) {
        testResult.setId(id);
        return ResponseEntity.ok(testResultService.updateTestResult(testResult));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTestResult(@PathVariable int id) {
        testResultService.deleteTestResult(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TestResult> getTestResultById(@PathVariable int id) {
        TestResult result = testResultService.getTestResultById(id);
        return result != null ? ResponseEntity.ok(result) : ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<List<TestResult>> getAllTestResults() {
        return ResponseEntity.ok(testResultService.getAllTestResults());
    }

    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<List<TestResult>> getTestResultsByAppointmentId(@PathVariable int appointmentId) {
        return ResponseEntity.ok(testResultService.getTestResultsByAppointmentId(appointmentId));
    }
}