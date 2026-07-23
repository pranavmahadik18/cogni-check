package com.cognicheck.service;

import com.cognicheck.dto.AuthResponse;
import com.cognicheck.dto.PatientLoginRequest;
import com.cognicheck.dto.PatientRegisterRequest;
import com.cognicheck.dto.PatientResponse;

import java.util.List;

public interface PatientService {

    PatientResponse registerPatient(PatientRegisterRequest request);

    AuthResponse loginPatient(PatientLoginRequest request);

    PatientResponse getPatientById(String id);

    PatientResponse updatePatient(String id, PatientRegisterRequest request);

    void deletePatient(String id);

    List<PatientResponse> getAllPatients();
}
