package com.cognicheck.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "questions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Question {

    @Id
    private String id;

    private String testId;        // reference to CognitiveTest._id

    private String questionText;

    private List<String> options; // list of answer choices (A, B, C, D)

    private String correctAnswer; // must match one of options exactly

    private String explanation;   // shown after answer is revealed

    private String difficulty;    // EASY, MEDIUM, HARD

    private Integer orderIndex;   // display order within the test

    private Integer points;       // max points for this question (default 10)

    @Builder.Default
    private Boolean isActive = true;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
