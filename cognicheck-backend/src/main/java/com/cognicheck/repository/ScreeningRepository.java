package com.cognicheck.repository;

import com.cognicheck.model.ScreeningResult;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScreeningRepository extends MongoRepository<ScreeningResult, String> {

    List<ScreeningResult> findByPatientIdOrderByCreatedAtDesc(String patientId);

    List<ScreeningResult> findByRiskLevel(String riskLevel);
}
