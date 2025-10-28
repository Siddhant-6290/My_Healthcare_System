package com.example.demo.service.impl;

import com.example.demo.model.DiagnosticCenter;
import com.example.demo.model.DiagnosticTest;
import com.example.demo.repository.DiagnosticCenterRepository;
import com.example.demo.repository.DiagnosticTestRepository;
import com.example.demo.service.DiagnosticCenterService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DiagnosticCenterServiceImpl implements DiagnosticCenterService {

    private final DiagnosticCenterRepository diagnosticCenterRepository;
    private final DiagnosticTestRepository diagnosticTestRepository;

    public DiagnosticCenterServiceImpl(DiagnosticCenterRepository diagnosticCenterRepository,
                                       DiagnosticTestRepository diagnosticTestRepository) {
        this.diagnosticCenterRepository = diagnosticCenterRepository;
        this.diagnosticTestRepository = diagnosticTestRepository;
    }

    @Override
    public DiagnosticCenter addCenter(DiagnosticCenter center) {
        return diagnosticCenterRepository.save(center);
    }

    @Override
    public DiagnosticCenter updateCenter(DiagnosticCenter center) {
        return diagnosticCenterRepository.save(center);
    }

    @Override
    public void deleteCenter(int id) {
        diagnosticCenterRepository.deleteById(id);
    }

    @Override
    public DiagnosticCenter getCenterById(int id) {
        return diagnosticCenterRepository.findById(id).orElse(null);
    }

    @Override
    public List<DiagnosticCenter> getAllCenters() {
        return diagnosticCenterRepository.findAll();
    }

    @Override
    public List<DiagnosticTest> getTestsByCenterId(int centerId) {
        return diagnosticTestRepository.findByDiagnosticCenterId(centerId);
    }
}