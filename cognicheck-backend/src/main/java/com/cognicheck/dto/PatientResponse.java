package com.cognicheck.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PatientResponse {

    private String id;
    private String fullName;
    private String email;
    private Integer age;
    private String gender;
    private String phone;
    private String emergencyContact;
    private String medicalHistory;
    private String role;
    private LocalDateTime createdAt;
}
