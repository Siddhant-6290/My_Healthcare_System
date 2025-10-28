package com.example.demo.service.impl;

import com.example.demo.model.Appointment;
import com.example.demo.model.ApprovalStatus;
import com.example.demo.model.Patient;
import com.example.demo.model.DiagnosticCenter;
import com.example.demo.model.DiagnosticTest;
import com.example.demo.repository.AppointmentRepository;
import com.example.demo.repository.PatientRepository;
import com.example.demo.repository.DiagnosticCenterRepository;
import com.example.demo.repository.DiagnosticTestRepository;
import com.example.demo.service.AppointmentService;
import com.example.demo.dto.AppointmentRequest;
import org.springframework.stereotype.Service;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DiagnosticCenterRepository diagnosticCenterRepository;
    private final DiagnosticTestRepository diagnosticTestRepository;

    public AppointmentServiceImpl(AppointmentRepository appointmentRepository,
                                  PatientRepository patientRepository,
                                  DiagnosticCenterRepository diagnosticCenterRepository,
                                  DiagnosticTestRepository diagnosticTestRepository) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.diagnosticCenterRepository = diagnosticCenterRepository;
        this.diagnosticTestRepository = diagnosticTestRepository;
    }

    @Override
    public Appointment createAppointment(AppointmentRequest request) {
        Appointment appointment = new Appointment();
        appointment.setAppointmentDate(request.getAppointmentDate());

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        appointment.setPatient(patient);

        DiagnosticCenter center = diagnosticCenterRepository.findById(request.getDiagnosticCenterId())
                .orElseThrow(() -> new RuntimeException("Diagnostic Center not found"));
        appointment.setDiagnosticCenter(center);

        Set<DiagnosticTest> tests = new HashSet<>();
        for (Integer testId : request.getTestIds()) {
            DiagnosticTest test = diagnosticTestRepository.findById(testId)
                    .orElseThrow(() -> new RuntimeException("Test not found"));
            tests.add(test);
        }
        appointment.setDiagnosticTests(tests);

        return appointmentRepository.save(appointment);
    }

    @Override
    public Appointment updateAppointmentStatus(int id, ApprovalStatus status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        appointment.setApprovalStatus(status);
        return appointmentRepository.save(appointment);
    }

    @Override
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @Override
    public Appointment getAppointmentById(int id) {
        return appointmentRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteAppointment(int id) {
        appointmentRepository.deleteById(id);
    }

    @Override
    public List<Appointment> getAppointmentsByPatientId(int patientId) {
        return appointmentRepository.findByPatientPatientId(patientId);
    }

    @Override
    public List<Appointment> getAppointmentsByStatus(ApprovalStatus status) {
        return appointmentRepository.findByApprovalStatus(status);
    }

    @Override
    public List<Appointment> getAppointmentsByPatientName(String patientName) {
        return appointmentRepository.findByPatientName(patientName);
    }
}