package com.example.demo.service.impl;

import com.example.demo.model.TestResult;
import com.example.demo.repository.TestResultRepository;
import com.example.demo.service.TestResultService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TestResultServiceImpl implements TestResultService {

    private final TestResultRepository testResultRepository;

    public TestResultServiceImpl(TestResultRepository testResultRepository) {
        this.testResultRepository = testResultRepository;
    }

    @Override
    public TestResult addTestResult(TestResult testResult) {
        return testResultRepository.save(testResult);
    }

    @Override
    public TestResult updateTestResult(TestResult testResult) {
        return testResultRepository.save(testResult);
    }

    @Override
    public void deleteTestResult(int id) {
        testResultRepository.deleteById(id);
    }

    @Override
    public TestResult getTestResultById(int id) {
        return testResultRepository.findById(id).orElse(null);
    }

    @Override
    public List<TestResult> getAllTestResults() {
        return testResultRepository.findAll();
    }

    @Override
    public List<TestResult> getTestResultsByAppointmentId(int appointmentId) {
        return testResultRepository.findByAppointmentId(appointmentId);
    }
}
