package com.example.demo.controller;

import com.example.demo.model.DiagnosticCenter;
import com.example.demo.model.DiagnosticTest;
import com.example.demo.service.DiagnosticCenterService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/centers")

public class DiagnosticCenterController {

    private final DiagnosticCenterService diagnosticCenterService;

    public DiagnosticCenterController(DiagnosticCenterService diagnosticCenterService) {
        this.diagnosticCenterService = diagnosticCenterService;
    }

    @PostMapping
    public ResponseEntity<DiagnosticCenter> addCenter(@RequestBody DiagnosticCenter center) {
        return ResponseEntity.ok(diagnosticCenterService.addCenter(center));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DiagnosticCenter> updateCenter(@PathVariable int id, @RequestBody DiagnosticCenter center) {
        center.setId(id);
        return ResponseEntity.ok(diagnosticCenterService.updateCenter(center));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCenter(@PathVariable int id) {
        diagnosticCenterService.deleteCenter(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiagnosticCenter> getCenterById(@PathVariable int id) {
        DiagnosticCenter center = diagnosticCenterService.getCenterById(id);
        return center != null ? ResponseEntity.ok(center) : ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<List<DiagnosticCenter>> getAllCenters() {
        return ResponseEntity.ok(diagnosticCenterService.getAllCenters());
    }

    @GetMapping("/{id}/tests")
    public ResponseEntity<List<DiagnosticTest>> getTestsByCenterId(@PathVariable int id) {
        return ResponseEntity.ok(diagnosticCenterService.getTestsByCenterId(id));
    }
}