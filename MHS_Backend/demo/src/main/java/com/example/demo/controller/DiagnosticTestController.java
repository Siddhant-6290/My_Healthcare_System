package com.example.demo.controller;

import com.example.demo.model.DiagnosticTest;
import com.example.demo.service.DiagnosticTestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tests")

public class DiagnosticTestController {

    private final DiagnosticTestService diagnosticTestService;

    public DiagnosticTestController(DiagnosticTestService diagnosticTestService) {
        this.diagnosticTestService = diagnosticTestService;
    }

    @PostMapping
    public ResponseEntity<DiagnosticTest> addTest(@RequestBody DiagnosticTest test) {
        return ResponseEntity.ok(diagnosticTestService.addTest(test));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DiagnosticTest> updateTest(@PathVariable int id, @RequestBody DiagnosticTest test) {
        test.setId(id);
        return ResponseEntity.ok(diagnosticTestService.updateTest(test));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTest(@PathVariable int id) {
        diagnosticTestService.deleteTest(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiagnosticTest> getTestById(@PathVariable int id) {
        DiagnosticTest test = diagnosticTestService.getTestById(id);
        return test != null ? ResponseEntity.ok(test) : ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<List<DiagnosticTest>> getAllTests() {
        return ResponseEntity.ok(diagnosticTestService.getAllTests());
    }

    @GetMapping("/search")
    public ResponseEntity<List<DiagnosticTest>> searchTestsByName(@RequestParam String name) {
        return ResponseEntity.ok(diagnosticTestService.searchTestsByName(name));
    }
}
