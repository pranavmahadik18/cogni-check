package com.cognicheck.service;

import com.cognicheck.dto.ScreeningResponse;
import com.cognicheck.dto.ScreeningSubmitRequest;

import java.util.List;

public interface ScreeningService {

    ScreeningResponse submitScreening(ScreeningSubmitRequest request);

    ScreeningResponse getById(String id);

    List<ScreeningResponse> getByPatientId(String patientId);

    List<ScreeningResponse> getAllScreenings();
}
