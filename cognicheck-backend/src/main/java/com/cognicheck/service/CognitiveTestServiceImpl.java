package com.cognicheck.service;

import com.cognicheck.dto.*;
import com.cognicheck.exception.BadRequestException;
import com.cognicheck.exception.ResourceNotFoundException;
import com.cognicheck.model.CognitiveTest;
import com.cognicheck.model.Question;
import com.cognicheck.model.TestSession;
import com.cognicheck.repository.CognitiveTestRepository;
import com.cognicheck.repository.QuestionRepository;
import com.cognicheck.repository.TestSessionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class CognitiveTestServiceImpl implements CognitiveTestService {

    private final CognitiveTestRepository testRepository;
    private final QuestionRepository questionRepository;
    private final TestSessionRepository sessionRepository;

    // ── Test Catalog ─────────────────────────────────────────────────────────

    @Override
    public List<CognitiveTestResponse> getAllTests() {
        return testRepository.findByIsActiveTrue()
                .stream()
                .map(this::mapTestToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CognitiveTestResponse getTestById(String testId) {
        CognitiveTest test = findTestOrThrow(testId);
        return mapTestToResponse(test);
    }

    // ── Questions ─────────────────────────────────────────────────────────────

    @Override
    public List<QuestionResponse> getQuestionsForTest(String testId) {
        findTestOrThrow(testId); // validate test exists
        return questionRepository
                .findByTestIdAndIsActiveTrueOrderByOrderIndexAsc(testId)
                .stream()
                .map(q -> mapQuestionToResponse(q, false)) // hide correct answer
                .collect(Collectors.toList());
    }

    // ── Session Management ────────────────────────────────────────────────────

    @Override
    public TestResultResponse submitTest(TestSubmitRequest request) {
        CognitiveTest test = findTestOrThrow(request.getTestId());

        List<Question> questions = questionRepository
                .findByTestIdAndIsActiveTrueOrderByOrderIndexAsc(request.getTestId());

        if (questions.isEmpty()) {
            throw new BadRequestException("No active questions found for test: " + test.getTitle());
        }

        // Grade answers
        Map<String, String> answers = request.getAnswers() != null ? request.getAnswers() : new HashMap<>();
        int totalScore = 0;
        int maxScore = 0;
        int correctCount = 0;
        List<TestResultResponse.AnswerDetail> details = new ArrayList<>();

        for (Question q : questions) {
            int maxPoints = q.getPoints() != null ? q.getPoints() : 10;
            maxScore += maxPoints;

            String selected = answers.get(q.getId());
            boolean isCorrect = q.getCorrectAnswer() != null
                    && q.getCorrectAnswer().equalsIgnoreCase(selected);
            int earned = isCorrect ? maxPoints : 0;
            if (isCorrect) correctCount++;
            totalScore += earned;

            details.add(TestResultResponse.AnswerDetail.builder()
                    .questionId(q.getId())
                    .questionText(q.getQuestionText())
                    .selectedAnswer(selected)
                    .correctAnswer(q.getCorrectAnswer())
                    .explanation(q.getExplanation())
                    .isCorrect(isCorrect)
                    .pointsEarned(earned)
                    .maxPoints(maxPoints)
                    .build());
        }

        double percentage = maxScore > 0 ? (double) totalScore / maxScore * 100 : 0;
        String performanceLevel = resolvePerformanceLevel(percentage);
        String performanceLabel = resolvePerformanceLabel(performanceLevel);
        String performanceColor = resolvePerformanceColor(performanceLevel);

        // Persist session
        TestSession session = TestSession.builder()
                .testId(test.getId())
                .testTitle(test.getTitle())
                .testType(test.getTestType())
                .patientId(request.getPatientId())
                .patientName(request.getPatientName())
                .patientEmail(request.getPatientEmail())
                .answers(answers)
                .score(totalScore)
                .maxScore(maxScore)
                .totalQuestions(questions.size())
                .correctAnswers(correctCount)
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .performanceLevel(performanceLevel)
                .completionTimeSeconds(request.getCompletionTimeSeconds())
                .startedAt(LocalDateTime.now().minusSeconds(
                        request.getCompletionTimeSeconds() != null ? request.getCompletionTimeSeconds() : 0))
                .build();

        TestSession saved = sessionRepository.save(session);

        return TestResultResponse.builder()
                .sessionId(saved.getId())
                .testId(test.getId())
                .testTitle(test.getTitle())
                .testType(test.getTestType())
                .patientId(request.getPatientId())
                .patientName(request.getPatientName())
                .score(totalScore)
                .maxScore(maxScore)
                .totalQuestions(questions.size())
                .correctAnswers(correctCount)
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .performanceLevel(performanceLevel)
                .performanceLabel(performanceLabel)
                .performanceColor(performanceColor)
                .completionTimeSeconds(request.getCompletionTimeSeconds())
                .completedAt(saved.getCompletedAt())
                .startedAt(saved.getStartedAt())
                .answerDetails(details)
                .build();
    }

    // ── Results & History ─────────────────────────────────────────────────────

    @Override
    public TestResultResponse getResultById(String sessionId) {
        TestSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("Test result not found with id: " + sessionId));
        return mapSessionToResult(session);
    }

    @Override
    public List<TestResultResponse> getTestHistory(String patientId) {
        return sessionRepository.findByPatientIdOrderByCompletedAtDesc(patientId)
                .stream()
                .map(this::mapSessionToResult)
                .collect(Collectors.toList());
    }

    @Override
    public Page<TestResultResponse> getTestHistoryPaged(String patientId, Pageable pageable) {
        return sessionRepository.findByPatientIdOrderByCompletedAtDesc(patientId, pageable)
                .map(this::mapSessionToResult);
    }

    // ── Dashboard ─────────────────────────────────────────────────────────────

    @Override
    public DashboardStatsResponse getDashboardStats(String patientId) {
        List<TestSession> sessions = sessionRepository.findByPatientIdOrderByCompletedAtDesc(patientId);

        long completed = sessions.size();

        double avgScore = sessions.stream()
                .mapToDouble(s -> s.getPercentage() != null ? s.getPercentage() : 0)
                .average()
                .orElse(0.0);

        double highestScore = sessions.stream()
                .mapToDouble(s -> s.getPercentage() != null ? s.getPercentage() : 0)
                .max()
                .orElse(0.0);

        TestSession latest = sessions.isEmpty() ? null : sessions.get(0);

        // Score history (last 10 sessions, oldest first for line chart)
        List<DashboardStatsResponse.ScoreEntry> scoreHistory = sessions.stream()
                .limit(10)
                .sorted(Comparator.comparing(TestSession::getCompletedAt, Comparator.nullsLast(Comparator.naturalOrder())))
                .map(s -> DashboardStatsResponse.ScoreEntry.builder()
                        .testTitle(s.getTestTitle())
                        .percentage(s.getPercentage())
                        .completedAt(s.getCompletedAt())
                        .build())
                .collect(Collectors.toList());

        // Test type breakdown for pie chart
        Map<String, Long> typeCountMap = sessions.stream()
                .filter(s -> s.getTestType() != null)
                .collect(Collectors.groupingBy(TestSession::getTestType, Collectors.counting()));

        List<DashboardStatsResponse.TestTypeCount> breakdown = typeCountMap.entrySet().stream()
                .map(e -> DashboardStatsResponse.TestTypeCount.builder()
                        .testType(e.getKey())
                        .count(e.getValue())
                        .build())
                .collect(Collectors.toList());

        return DashboardStatsResponse.builder()
                .completedTests(completed)
                .averageScore(Math.round(avgScore * 100.0) / 100.0)
                .highestScore(Math.round(highestScore * 100.0) / 100.0)
                .latestTestTitle(latest != null ? latest.getTestTitle() : null)
                .latestTestDate(latest != null ? latest.getCompletedAt() : null)
                .latestPerformanceLevel(latest != null ? latest.getPerformanceLevel() : null)
                .scoreHistory(scoreHistory)
                .testTypeBreakdown(breakdown)
                .build();
    }

    // ── Leaderboard ───────────────────────────────────────────────────────────

    @Override
    public List<TestResultResponse> getLeaderboard() {
        return sessionRepository.findTop10ByOrderByScoreDescCompletedAtDesc()
                .stream()
                .map(this::mapSessionToResult)
                .collect(Collectors.toList());
    }

    // ── Admin: Question CRUD ──────────────────────────────────────────────────

    @Override
    public QuestionResponse createQuestion(QuestionRequest request) {
        findTestOrThrow(request.getTestId()); // validate test exists

        Question question = Question.builder()
                .testId(request.getTestId())
                .questionText(request.getQuestionText())
                .options(request.getOptions())
                .correctAnswer(request.getCorrectAnswer())
                .explanation(request.getExplanation())
                .difficulty(request.getDifficulty())
                .orderIndex(request.getOrderIndex())
                .points(request.getPoints() != null ? request.getPoints() : 10)
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();

        Question saved = questionRepository.save(question);
        return mapQuestionToResponse(saved, true);
    }

    @Override
    public QuestionResponse updateQuestion(String questionId, QuestionRequest request) {
        Question existing = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + questionId));

        existing.setQuestionText(request.getQuestionText());
        existing.setOptions(request.getOptions());
        existing.setCorrectAnswer(request.getCorrectAnswer());
        existing.setExplanation(request.getExplanation());
        existing.setDifficulty(request.getDifficulty());
        existing.setOrderIndex(request.getOrderIndex());
        if (request.getPoints() != null) existing.setPoints(request.getPoints());
        if (request.getIsActive() != null) existing.setIsActive(request.getIsActive());

        Question updated = questionRepository.save(existing);
        return mapQuestionToResponse(updated, true);
    }

    @Override
    public void deleteQuestion(String questionId) {
        if (!questionRepository.existsById(questionId)) {
            throw new ResourceNotFoundException("Question not found with id: " + questionId);
        }
        questionRepository.deleteById(questionId);
    }

    @Override
    public List<QuestionResponse> getAdminQuestionsForTest(String testId) {
        findTestOrThrow(testId);
        return questionRepository.findByTestIdOrderByOrderIndexAsc(testId)
                .stream()
                .map(q -> mapQuestionToResponse(q, true)) // include answer for admin
                .collect(Collectors.toList());
    }

    // ── Private Helpers ───────────────────────────────────────────────────────

    private CognitiveTest findTestOrThrow(String testId) {
        return testRepository.findById(testId)
                .orElseThrow(() -> new ResourceNotFoundException("Cognitive test not found with id: " + testId));
    }

    private String resolvePerformanceLevel(double percentage) {
        if (percentage >= 85) return "EXCELLENT";
        if (percentage >= 70) return "GOOD";
        if (percentage >= 50) return "AVERAGE";
        return "NEEDS_ATTENTION";
    }

    private String resolvePerformanceLabel(String level) {
        return switch (level) {
            case "EXCELLENT" -> "Excellent";
            case "GOOD" -> "Good";
            case "AVERAGE" -> "Average";
            default -> "Needs Attention";
        };
    }

    private String resolvePerformanceColor(String level) {
        return switch (level) {
            case "EXCELLENT" -> "success";
            case "GOOD" -> "primary";
            case "AVERAGE" -> "warning";
            default -> "danger";
        };
    }

    private CognitiveTestResponse mapTestToResponse(CognitiveTest test) {
        long qCount = questionRepository.countByTestIdAndIsActiveTrue(test.getId());
        return CognitiveTestResponse.builder()
                .id(test.getId())
                .title(test.getTitle())
                .description(test.getDescription())
                .testType(test.getTestType())
                .iconName(test.getIconName())
                .timeLimitSeconds(test.getTimeLimitSeconds())
                .difficulty(test.getDifficulty())
                .totalQuestions((int) qCount)
                .isActive(test.getIsActive())
                .instructions(test.getInstructions())
                .createdAt(test.getCreatedAt())
                .build();
    }

    private QuestionResponse mapQuestionToResponse(Question q, boolean includeAnswer) {
        return QuestionResponse.builder()
                .id(q.getId())
                .testId(q.getTestId())
                .questionText(q.getQuestionText())
                .options(q.getOptions())
                .difficulty(q.getDifficulty())
                .orderIndex(q.getOrderIndex())
                .points(q.getPoints())
                .isActive(q.getIsActive())
                .createdAt(q.getCreatedAt())
                .correctAnswer(includeAnswer ? q.getCorrectAnswer() : null)
                .explanation(includeAnswer ? q.getExplanation() : null)
                .build();
    }

    private TestResultResponse mapSessionToResult(TestSession session) {
        String performanceLabel = resolvePerformanceLabel(
                session.getPerformanceLevel() != null ? session.getPerformanceLevel() : "NEEDS_ATTENTION");
        String performanceColor = resolvePerformanceColor(
                session.getPerformanceLevel() != null ? session.getPerformanceLevel() : "NEEDS_ATTENTION");

        return TestResultResponse.builder()
                .sessionId(session.getId())
                .testId(session.getTestId())
                .testTitle(session.getTestTitle())
                .testType(session.getTestType())
                .patientId(session.getPatientId())
                .patientName(session.getPatientName())
                .score(session.getScore())
                .maxScore(session.getMaxScore())
                .totalQuestions(session.getTotalQuestions())
                .correctAnswers(session.getCorrectAnswers())
                .percentage(session.getPercentage())
                .performanceLevel(session.getPerformanceLevel())
                .performanceLabel(performanceLabel)
                .performanceColor(performanceColor)
                .completionTimeSeconds(session.getCompletionTimeSeconds())
                .completedAt(session.getCompletedAt())
                .startedAt(session.getStartedAt())
                .answerDetails(null) // not loaded for list views for performance
                .build();
    }
}
