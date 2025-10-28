package com.example.demo.service;

import com.example.demo.model.Appointment;
import com.example.demo.model.ApprovalStatus;
import com.example.demo.dto.AppointmentRequest;
import java.util.List;

public interface AppointmentService {
    Appointment createAppointment(AppointmentRequest request);
    Appointment updateAppointmentStatus(int id, ApprovalStatus status);
    List<Appointment> getAllAppointments();
    Appointment getAppointmentById(int id);
    void deleteAppointment(int id);
    List<Appointment> getAppointmentsByPatientId(int patientId);
    List<Appointment> getAppointmentsByStatus(ApprovalStatus status);
    List<Appointment> getAppointmentsByPatientName(String patientName);
}