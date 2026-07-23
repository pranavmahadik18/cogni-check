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
public class TestResultResponse {

    private String sessionId;

    // Test info
    private String testId;
    private String testTitle;
    private String testType;

    // Patient info
    private String patientId;
    private String patientName;

    // Score
    private Integer score;
    private Integer maxScore;
    private Integer totalQuestions;
    private Integer correctAnswers;
    private Double percentage;

    // Performance
    private String performanceLevel;  // EXCELLENT, GOOD, AVERAGE, NEEDS_ATTENTION
    private String performanceLabel;  // Human-readable label
    private String performanceColor;  // CSS color hint for frontend (green, blue, yellow, red)

    // Timing
    private Integer completionTimeSeconds;
    private LocalDateTime completedAt;
    private LocalDateTime startedAt;

    // Detailed answer breakdown: list of per-question results
    private List<AnswerDetail> answerDetails;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AnswerDetail {
        private String questionId;
        private String questionText;
        private String selectedAnswer;
        private String correctAnswer;
        private String explanation;
        private Boolean isCorrect;
        private Integer pointsEarned;
        private Integer maxPoints;
    }
}
