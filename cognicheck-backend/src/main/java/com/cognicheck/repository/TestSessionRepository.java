package com.cognicheck.repository;

import com.cognicheck.model.TestSession;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestSessionRepository extends MongoRepository<TestSession, String> {

    List<TestSession> findByPatientIdOrderByCompletedAtDesc(String patientId);

    Page<TestSession> findByPatientIdOrderByCompletedAtDesc(String patientId, Pageable pageable);

    List<TestSession> findTop10ByOrderByScoreDescCompletedAtDesc();

    List<TestSession> findByTestIdOrderByScoreDescCompletedAtDesc(String testId);

    long countByPatientId(String patientId);

    // For dashboard stats
    List<TestSession> findTop5ByPatientIdOrderByCompletedAtDesc(String patientId);
}
