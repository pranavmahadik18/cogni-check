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
public class DashboardStatsResponse {

    private Long completedTests;
    private Double averageScore;       // percentage average across all tests
    private Double highestScore;       // highest percentage achieved
    private String latestTestTitle;
    private LocalDateTime latestTestDate;
    private String latestPerformanceLevel;

    // Chart data for line chart (score over time)
    private List<ScoreEntry> scoreHistory;

    // Chart data for pie chart (tests by type)
    private List<TestTypeCount> testTypeBreakdown;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ScoreEntry {
        private String testTitle;
        private Double percentage;
        private LocalDateTime completedAt;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TestTypeCount {
        private String testType;
        private Long count;
    }
}
