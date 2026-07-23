package com.cognicheck.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TestSubmitRequest {

    @NotBlank(message = "Test ID is required")
    private String testId;

    // patientId resolved from JWT on server; may be supplied by client as fallback
    private String patientId;
    private String patientName;
    private String patientEmail;

    @NotNull(message = "Answers map is required")
    private Map<String, String> answers; // questionId -> selected answer text

    @NotNull(message = "Completion time is required")
    private Integer completionTimeSeconds;
}
