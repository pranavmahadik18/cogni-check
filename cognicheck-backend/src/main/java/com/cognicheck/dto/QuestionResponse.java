package com.cognicheck.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuestionResponse {

    private String id;
    private String testId;
    private String questionText;
    private List<String> options;
    private String difficulty;
    private Integer orderIndex;
    private Integer points;
    private Boolean isActive;
    private LocalDateTime createdAt;

    // correctAnswer is intentionally omitted for the player-facing API
    // It is included separately via a dedicated admin endpoint
    private String correctAnswer; // nullable; only populated for admin views
    private String explanation;   // nullable; only populated after submission
}
