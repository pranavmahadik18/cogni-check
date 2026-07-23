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

@Document(collection = "cognitive_tests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CognitiveTest {

    @Id
    private String id;

    private String title;

    private String description;

    private String testType; // MEMORY, ATTENTION, PATTERN_RECOGNITION, NUMBER_SEQUENCE,
                             // WORD_RECALL, COLOR_MATCHING, SHAPE_RECOGNITION, REACTION_TIME

    private String iconName; // for frontend icon mapping

    private Integer timeLimitSeconds; // per-test global timer

    private String difficulty; // EASY, MEDIUM, HARD

    private Integer totalQuestions;

    @Builder.Default
    private Boolean isActive = true;

    private String instructions; // brief instructions shown before starting

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
