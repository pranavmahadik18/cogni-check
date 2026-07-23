package com.cognicheck.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScreeningResponse {

    private String id;
    private String patientId;
    private String patientName;
    private Integer patientAge;

    private Integer totalScore;
    private Integer maxScore;
    private String riskLevel;

    private Map<String, Integer> domainScores;
    private List<String> recommendations;
    private Boolean doctorConsultationAdvised;

    private LocalDateTime createdAt;
}
