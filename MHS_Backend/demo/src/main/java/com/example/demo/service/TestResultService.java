package com.example.demo.service;

import com.example.demo.model.TestResult;
import java.util.List;

public interface TestResultService {
    TestResult addTestResult(TestResult testResult);
    TestResult updateTestResult(TestResult testResult);
    void deleteTestResult(int id);
    TestResult getTestResultById(int id);
    List<TestResult> getAllTestResults();
    List<TestResult> getTestResultsByAppointmentId(int appointmentId);
}