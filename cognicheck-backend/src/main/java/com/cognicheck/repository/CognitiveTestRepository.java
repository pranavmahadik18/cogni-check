package com.cognicheck.repository;

import com.cognicheck.model.CognitiveTest;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CognitiveTestRepository extends MongoRepository<CognitiveTest, String> {

    List<CognitiveTest> findByIsActiveTrue();

    boolean existsByTestType(String testType);
}
