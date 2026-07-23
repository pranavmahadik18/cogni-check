package com.cognicheck.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminStatsResponse {

    private long totalPatients;
    private long totalDoctors;
    private long totalAppointments;
    private long totalScreenings;

    private long highRiskCount;
    private long mildImpairmentCount;
    private long lowRiskCount;
}
