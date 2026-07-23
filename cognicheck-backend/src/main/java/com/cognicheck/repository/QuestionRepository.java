package com.cognicheck.repository;

import com.cognicheck.model.Question;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends MongoRepository<Question, String> {

    List<Question> findByTestIdAndIsActiveTrueOrderByOrderIndexAsc(String testId);

    List<Question> findByTestIdOrderByOrderIndexAsc(String testId);

    long countByTestIdAndIsActiveTrue(String testId);

    void deleteByTestId(String testId);
}
