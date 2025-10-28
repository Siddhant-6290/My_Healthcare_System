package com.example.demo.service;

import com.example.demo.model.DiagnosticTest;
import java.util.List;

public interface DiagnosticTestService {
    DiagnosticTest addTest(DiagnosticTest test);
    DiagnosticTest updateTest(DiagnosticTest test);
    void deleteTest(int id);
    DiagnosticTest getTestById(int id);
    List<DiagnosticTest> getAllTests();
    List<DiagnosticTest> searchTestsByName(String testName);
}