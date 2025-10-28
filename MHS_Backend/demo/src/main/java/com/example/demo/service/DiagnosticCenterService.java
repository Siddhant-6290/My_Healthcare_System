package com.example.demo.service;

import com.example.demo.model.DiagnosticCenter;
import com.example.demo.model.DiagnosticTest;
import java.util.List;

public interface DiagnosticCenterService {
    DiagnosticCenter addCenter(DiagnosticCenter center);
    DiagnosticCenter updateCenter(DiagnosticCenter center);
    void deleteCenter(int id);
    DiagnosticCenter getCenterById(int id);
    List<DiagnosticCenter> getAllCenters();
    List<DiagnosticTest> getTestsByCenterId(int centerId);
}