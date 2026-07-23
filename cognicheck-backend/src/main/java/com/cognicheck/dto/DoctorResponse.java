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
public class DoctorResponse {

    private String id;
    private String fullName;
    private String email;
    private String specialization;
    private String licenseNumber;
    private String hospitalAffiliation;
    private Integer experienceYears;
    private String phone;
    private Double consultationFee;
    private Boolean availableForBooking;
    private String role;
    private LocalDateTime createdAt;
}
