package com.cognicheck.service;

import com.cognicheck.dto.AuthResponse;
import com.cognicheck.dto.DoctorLoginRequest;
import com.cognicheck.dto.DoctorRegisterRequest;
import com.cognicheck.dto.DoctorResponse;

import java.util.List;

public interface DoctorService {

    DoctorResponse registerDoctor(DoctorRegisterRequest request);

    AuthResponse loginDoctor(DoctorLoginRequest request);

    DoctorResponse getDoctorById(String id);

    DoctorResponse updateDoctor(String id, DoctorRegisterRequest request);

    void deleteDoctor(String id);

    List<DoctorResponse> getAllDoctors();

    List<DoctorResponse> getAvailableDoctors();
}
