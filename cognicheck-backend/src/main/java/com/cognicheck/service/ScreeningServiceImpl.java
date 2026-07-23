package com.cognicheck.service;

import com.cognicheck.dto.ScreeningResponse;
import com.cognicheck.dto.ScreeningSubmitRequest;
import com.cognicheck.exception.ResourceNotFoundException;
import com.cognicheck.model.Patient;
import com.cognicheck.model.ScreeningResult;
import com.cognicheck.repository.PatientRepository;
import com.cognicheck.repository.ScreeningRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ScreeningServiceImpl implements ScreeningService {

    private final ScreeningRepository screeningRepository;
    private final PatientRepository patientRepository;

    @Override
    public ScreeningResponse submitScreening(ScreeningSubmitRequest request) {
        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with ID: " + request.getPatientId()));

        Map<String, Integer> domainScores = request.getDomainScores();
        int totalScore = domainScores != null ? domainScores.values().stream().mapToInt(Integer::intValue).sum() : 0;
        int maxScore = 30;

        String riskLevel;
        boolean doctorAdvised;
        List<String> recommendations = new ArrayList<>();

        if (totalScore >= 25) {
            riskLevel = "LOW_RISK";
            doctorAdvised = false;
            recommendations.add("Your cognitive scores are within the expected healthy range.");
            recommendations.add("Maintain an active lifestyle, regular exercise, and cognitive brain exercises.");
            recommendations.add("Schedule an annual routine cognitive check-up.");
        } else if (totalScore >= 18) {
            riskLevel = "MILD_COGNITIVE_IMPAIRMENT";
            doctorAdvised = true;
            recommendations.add("Slight cognitive performance variations detected in memory or orientation domains.");
            recommendations.add("We recommend booking a consultation with a cognitive neurologist for further clinical review.");
            recommendations.add("Monitor symptoms over time and engage in social and mental activities.");
        } else {
            riskLevel = "HIGH_RISK";
            doctorAdvised = true;
            recommendations.add("Significant performance indicators suggest elevated risk of cognitive decline.");
            recommendations.add("Immediate consultation with a specialist neurologist is strongly recommended.");
            recommendations.add("Share your test assessment summary with your healthcare provider during your visit.");
        }

        ScreeningResult result = ScreeningResult.builder()
                .patientId(patient.getId())
                .patientName(patient.getFullName())
                .patientAge(patient.getAge() != null ? patient.getAge() : 60)
                .totalScore(totalScore)
                .maxScore(maxScore)
                .riskLevel(riskLevel)
                .domainScores(domainScores)
                .recommendations(recommendations)
                .doctorConsultationAdvised(doctorAdvised)
                .build();

        ScreeningResult saved = screeningRepository.save(result);

        // Update patient's last screening risk level
        patient.setLastScreeningDate(java.time.LocalDate.now().toString());
        patient.setRiskLevel(riskLevel);
        patientRepository.save(patient);

        return mapToResponse(saved);
    }

    @Override
    public ScreeningResponse getById(String id) {
        ScreeningResult result = screeningRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Screening result not found with ID: " + id));
        return mapToResponse(result);
    }

    @Override
    public List<ScreeningResponse> getByPatientId(String patientId) {
        return screeningRepository.findByPatientIdOrderByCreatedAtDesc(patientId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ScreeningResponse> getAllScreenings() {
        return screeningRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ScreeningResponse mapToResponse(ScreeningResult result) {
        return ScreeningResponse.builder()
                .id(result.getId())
                .patientId(result.getPatientId())
                .patientName(result.getPatientName())
                .patientAge(result.getPatientAge())
                .totalScore(result.getTotalScore())
                .maxScore(result.getMaxScore())
                .riskLevel(result.getRiskLevel())
                .domainScores(result.getDomainScores())
                .recommendations(result.getRecommendations())
                .doctorConsultationAdvised(result.getDoctorConsultationAdvised())
                .createdAt(result.getCreatedAt())
                .build();
    }
}
