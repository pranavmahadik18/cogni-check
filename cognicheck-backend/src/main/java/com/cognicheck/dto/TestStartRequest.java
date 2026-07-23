package com.cognicheck.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TestStartRequest {

    @NotBlank(message = "Test ID is required")
    private String testId;

    // patientId is resolved from JWT on the server side
    // Kept here for frontend convenience / non-secured contexts
    private String patientId;
}
