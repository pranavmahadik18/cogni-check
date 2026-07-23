package com.cognicheck.controller;

import com.cognicheck.dto.*;
import com.cognicheck.service.CognitiveTestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tests")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CognitiveTestController {

    private final CognitiveTestService testService;

    // ── Test Catalog ─────────────────────────────────────────────────────────

    /**
     * GET /api/tests
     * Returns all active cognitive tests (no questions).
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<CognitiveTestResponse>>> getAllTests() {
        List<CognitiveTestResponse> tests = testService.getAllTests();
        return ResponseEntity.ok(ApiResponse.success("Cognitive tests fetched successfully", tests));
    }

    /**
     * GET /api/tests/{id}
     * Returns a single test by ID (no questions).
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CognitiveTestResponse>> getTestById(@PathVariable String id) {
        CognitiveTestResponse test = testService.getTestById(id);
        return ResponseEntity.ok(ApiResponse.success("Test details fetched", test));
    }

    // ── Questions (player-facing, answers hidden) ─────────────────────────────

    /**
     * GET /api/tests/{testId}/questions
     * Returns questions for a test WITHOUT revealing correct answers.
     */
    @GetMapping("/{testId}/questions")
    public ResponseEntity<ApiResponse<List<QuestionResponse>>> getQuestionsForTest(
            @PathVariable String testId) {
        List<QuestionResponse> questions = testService.getQuestionsForTest(testId);
        return ResponseEntity.ok(ApiResponse.success("Questions fetched", questions));
    }

    // ── Submit Test ────────────────────────────────────────────────────────────

    /**
     * POST /api/tests/submit
     * Submits a completed test. Grades answers, stores result, returns rich response.
     */
    @PostMapping("/submit")
    public ResponseEntity<ApiResponse<TestResultResponse>> submitTest(
            @Valid @RequestBody TestSubmitRequest request,
            Authentication authentication) {

        // Resolve patientId / patientName from JWT principal if not provided
        if (authentication != null && authentication.getPrincipal() != null) {
            String email = authentication.getPrincipal().toString();
            if (request.getPatientId() == null || request.getPatientId().isBlank()) {
                request.setPatientId(email);
            }
            if (request.getPatientEmail() == null || request.getPatientEmail().isBlank()) {
                request.setPatientEmail(email);
            }
        }

        TestResultResponse result = testService.submitTest(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Test submitted and graded successfully", result));
    }

    // ── Results & History ──────────────────────────────────────────────────────

    /**
     * GET /api/tests/result/{sessionId}
     * Fetch a previously completed test result by session ID.
     */
    @GetMapping("/result/{sessionId}")
    public ResponseEntity<ApiResponse<TestResultResponse>> getResult(@PathVariable String sessionId) {
        TestResultResponse result = testService.getResultById(sessionId);
        return ResponseEntity.ok(ApiResponse.success("Result fetched successfully", result));
    }

    /**
     * GET /api/tests/history?patientId=&page=&size=
     * Paginated history for a patient.
     */
    @GetMapping("/history")
    public ResponseEntity<ApiResponse<Page<TestResultResponse>>> getHistory(
            @RequestParam String patientId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<TestResultResponse> history = testService.getTestHistoryPaged(patientId, pageable);
        return ResponseEntity.ok(ApiResponse.success("Test history fetched", history));
    }

    // ── Dashboard ──────────────────────────────────────────────────────────────

    /**
     * GET /api/tests/dashboard?patientId=
     * Returns stat cards and chart data for patient dashboard.
     */
    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getDashboard(
            @RequestParam String patientId) {
        DashboardStatsResponse stats = testService.getDashboardStats(patientId);
        return ResponseEntity.ok(ApiResponse.success("Dashboard stats loaded", stats));
    }

    // ── Leaderboard ────────────────────────────────────────────────────────────

    /**
     * GET /api/tests/leaderboard
     * Returns top 10 scores globally.
     */
    @GetMapping("/leaderboard")
    public ResponseEntity<ApiResponse<List<TestResultResponse>>> getLeaderboard() {
        List<TestResultResponse> leaderboard = testService.getLeaderboard();
        return ResponseEntity.ok(ApiResponse.success("Leaderboard fetched", leaderboard));
    }

    // ── Admin: Question CRUD ───────────────────────────────────────────────────

    /**
     * POST /api/tests/questions
     * Admin: Add a new question to a test.
     */
    @PostMapping("/questions")
    public ResponseEntity<ApiResponse<QuestionResponse>> createQuestion(
            @Valid @RequestBody QuestionRequest request) {
        QuestionResponse question = testService.createQuestion(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Question created successfully", question));
    }

    /**
     * PUT /api/tests/questions/{id}
     * Admin: Update an existing question.
     */
    @PutMapping("/questions/{id}")
    public ResponseEntity<ApiResponse<QuestionResponse>> updateQuestion(
            @PathVariable String id,
            @Valid @RequestBody QuestionRequest request) {
        QuestionResponse question = testService.updateQuestion(id, request);
        return ResponseEntity.ok(ApiResponse.success("Question updated successfully", question));
    }

    /**
     * DELETE /api/tests/questions/{id}
     * Admin: Delete a question.
     */
    @DeleteMapping("/questions/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteQuestion(@PathVariable String id) {
        testService.deleteQuestion(id);
        return ResponseEntity.ok(ApiResponse.success("Question deleted successfully", null));
    }

    /**
     * GET /api/tests/{testId}/questions/admin
     * Admin: View all questions for a test including correct answers.
     */
    @GetMapping("/{testId}/questions/admin")
    public ResponseEntity<ApiResponse<List<QuestionResponse>>> getAdminQuestions(
            @PathVariable String testId) {
        List<QuestionResponse> questions = testService.getAdminQuestionsForTest(testId);
        return ResponseEntity.ok(ApiResponse.success("Admin questions fetched", questions));
    }
}
