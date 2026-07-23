package com.cognicheck.controller;

import com.cognicheck.dto.ApiResponse;
import com.cognicheck.dto.ScreeningResponse;
import com.cognicheck.dto.ScreeningSubmitRequest;
import com.cognicheck.service.ScreeningService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/screening")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ScreeningController {

    private final ScreeningService screeningService;

    @PostMapping("/submit")
    public ResponseEntity<ApiResponse<ScreeningResponse>> submitScreening(
            @Valid @RequestBody ScreeningSubmitRequest request) {
        ScreeningResponse response = screeningService.submitScreening(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Cognitive screening evaluated and saved", response));
    }

    @GetMapping("/result/{id}")
    public ResponseEntity<ApiResponse<ScreeningResponse>> getScreeningResult(@PathVariable String id) {
        ScreeningResponse response = screeningService.getById(id);
        return ResponseEntity.ok(ApiResponse.success("Screening assessment result fetched", response));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<ApiResponse<List<ScreeningResponse>>> getPatientScreenings(@PathVariable String patientId) {
        List<ScreeningResponse> list = screeningService.getByPatientId(patientId);
        return ResponseEntity.ok(ApiResponse.success("Fetched patient test history", list));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ScreeningResponse>>> getAllScreenings() {
        List<ScreeningResponse> list = screeningService.getAllScreenings();
        return ResponseEntity.ok(ApiResponse.success("Fetched all screening records", list));
    }
}
