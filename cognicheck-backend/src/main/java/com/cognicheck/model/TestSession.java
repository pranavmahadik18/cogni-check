package com.cognicheck.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.Map;

@Document(collection = "test_sessions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TestSession {

    @Id
    private String id;

    // Test reference
    private String testId;
    private String testTitle;
    private String testType;

    // Patient reference
    private String patientId;
    private String patientName;
    private String patientEmail;

    // Answers: questionId -> selected answer string
    private Map<String, String> answers;

    // Scoring
    private Integer score;            // raw score achieved
    private Integer maxScore;         // maximum possible score
    private Integer totalQuestions;
    private Integer correctAnswers;
    private Double percentage;

    // Performance level: EXCELLENT, GOOD, AVERAGE, NEEDS_ATTENTION
    private String performanceLevel;

    // Timing
    private Integer completionTimeSeconds;
    private LocalDateTime startedAt;

    @CreatedDate
    private LocalDateTime completedAt;
}
