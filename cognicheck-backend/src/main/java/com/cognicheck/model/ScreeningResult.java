package com.cognicheck.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Document(collection = "screening_results")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScreeningResult {

    @Id
    private String id;

    private String patientId;
    private String patientName;
    private Integer patientAge;

    private Integer totalScore;
    private Integer maxScore;
    private String riskLevel; // LOW_RISK, MILD_COGNITIVE_IMPAIRMENT, HIGH_RISK

    private Map<String, Integer> domainScores; // e.g. {"Memory": 5, "Orientation": 6, ...}
    private List<String> recommendations;
    private Boolean doctorConsultationAdvised;

    @CreatedDate
    private LocalDateTime createdAt;
}
