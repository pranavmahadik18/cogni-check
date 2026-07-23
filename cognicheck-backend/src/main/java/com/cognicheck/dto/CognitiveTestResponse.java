package com.cognicheck.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CognitiveTestResponse {

    private String id;
    private String title;
    private String description;
    private String testType;
    private String iconName;
    private Integer timeLimitSeconds;
    private String difficulty;
    private Integer totalQuestions;
    private Boolean isActive;
    private String instructions;
    private LocalDateTime createdAt;
}
