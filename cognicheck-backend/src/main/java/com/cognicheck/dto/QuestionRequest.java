package com.cognicheck.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuestionRequest {

    @NotBlank(message = "Test ID is required")
    private String testId;

    @NotBlank(message = "Question text is required")
    private String questionText;

    @NotEmpty(message = "Options list must not be empty")
    private List<String> options;

    @NotBlank(message = "Correct answer is required")
    private String correctAnswer;

    private String explanation;

    @NotBlank(message = "Difficulty is required")
    private String difficulty;  // EASY, MEDIUM, HARD

    @NotNull(message = "Order index is required")
    private Integer orderIndex;

    @Builder.Default
    private Integer points = 10;

    @Builder.Default
    private Boolean isActive = true;
}
