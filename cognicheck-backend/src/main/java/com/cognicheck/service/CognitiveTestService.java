package com.cognicheck.service;

import com.cognicheck.dto.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface CognitiveTestService {

    // ── Test Catalog ─────────────────────────────────────────────────────────
    List<CognitiveTestResponse> getAllTests();

    CognitiveTestResponse getTestById(String testId);

    // ── Questions (with answers hidden) ──────────────────────────────────────
    List<QuestionResponse> getQuestionsForTest(String testId);

    // ── Session Management ────────────────────────────────────────────────────
    TestResultResponse submitTest(TestSubmitRequest request);

    // ── Results & History ─────────────────────────────────────────────────────
    TestResultResponse getResultById(String sessionId);

    List<TestResultResponse> getTestHistory(String patientId);

    Page<TestResultResponse> getTestHistoryPaged(String patientId, Pageable pageable);

    // ── Dashboard ─────────────────────────────────────────────────────────────
    DashboardStatsResponse getDashboardStats(String patientId);

    // ── Leaderboard ───────────────────────────────────────────────────────────
    List<TestResultResponse> getLeaderboard();

    // ── Admin: Question CRUD ──────────────────────────────────────────────────
    QuestionResponse createQuestion(QuestionRequest request);

    QuestionResponse updateQuestion(String questionId, QuestionRequest request);

    void deleteQuestion(String questionId);

    List<QuestionResponse> getAdminQuestionsForTest(String testId);
}
