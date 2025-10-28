package com.example.demo.service.impl;

import com.example.demo.model.DiagnosticTest;
import com.example.demo.repository.DiagnosticTestRepository;
import com.example.demo.service.DiagnosticTestService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DiagnosticTestServiceImpl implements DiagnosticTestService {

    private final DiagnosticTestRepository diagnosticTestRepository;

    public DiagnosticTestServiceImpl(DiagnosticTestRepository diagnosticTestRepository) {
        this.diagnosticTestRepository = diagnosticTestRepository;
    }

    @Override
    public DiagnosticTest addTest(DiagnosticTest test) {
        return diagnosticTestRepository.save(test);
    }

    @Override
    public DiagnosticTest updateTest(DiagnosticTest test) {
        return diagnosticTestRepository.save(test);
    }

    @Override
    public void deleteTest(int id) {
        diagnosticTestRepository.deleteById(id);
    }

    @Override
    public DiagnosticTest getTestById(int id) {
        return diagnosticTestRepository.findById(id).orElse(null);
    }

    @Override
    public List<DiagnosticTest> getAllTests() {
        return diagnosticTestRepository.findAll();
    }

    @Override
    public List<DiagnosticTest> searchTestsByName(String testName) {
        return diagnosticTestRepository.findByTestNameContaining(testName);
    }
}