package com.cognicheck.service;

import com.cognicheck.dto.AppointmentBookingRequest;
import com.cognicheck.dto.AppointmentResponse;
import com.cognicheck.dto.AppointmentStatusUpdateRequest;

import java.util.List;

public interface AppointmentService {

    AppointmentResponse bookAppointment(AppointmentBookingRequest request);

    AppointmentResponse updateStatus(String id, AppointmentStatusUpdateRequest request);

    AppointmentResponse getById(String id);

    List<AppointmentResponse> getAppointmentsByPatientId(String patientId);

    List<AppointmentResponse> getAppointmentsByDoctorId(String doctorId);

    List<AppointmentResponse> getAllAppointments();

    void cancelAppointment(String id);
}
