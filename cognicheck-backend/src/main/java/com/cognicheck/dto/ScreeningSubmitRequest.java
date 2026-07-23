package com.cognicheck.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ScreeningSubmitRequest {

    @NotBlank(message = "Patient ID is required")
    private String patientId;

    private Map<String, Integer> domainScores; // e.g. {"Memory": 6, "Orientation": 6, "Attention": 5, "Language": 5, "Executive": 4}
    private Map<String, String> answers; // Raw question responses if stored
}
