package com.cognicheck.config;

import com.cognicheck.model.CognitiveTest;
import com.cognicheck.model.Question;
import com.cognicheck.repository.CognitiveTestRepository;
import com.cognicheck.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final CognitiveTestRepository testRepository;
    private final QuestionRepository questionRepository;

    @Override
    public void run(String... args) {
        if (!testRepository.findByIsActiveTrue().isEmpty()) {
            log.info("Cognitive tests already seeded. Skipping initialization.");
            return;
        }
        log.info("Seeding cognitive tests and questions...");
        seedAllTests();
        log.info("Seeding complete.");
    }

    private void seedAllTests() {
        seedMemoryTest();
        seedAttentionTest();
        seedPatternRecognitionTest();
        seedNumberSequenceTest();
        seedWordRecallTest();
        seedColorMatchingTest();
        seedShapeRecognitionTest();
        seedReactionTimeTest();
    }

    // ── 1. Memory Test ────────────────────────────────────────────────────────

    private void seedMemoryTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Memory Test")
                .description("Evaluate your short-term and working memory capacity through a series of recall challenges.")
                .testType("MEMORY")
                .iconName("Brain")
                .timeLimitSeconds(300)
                .difficulty("MEDIUM")
                .instructions("Read each question carefully. You will be asked to recall words, numbers, or sequences presented to you.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("Which of the following word sets was presented to you at the start of this test?")
                .options(List.of("Apple – River – Sunset", "Tree – Cloud – Book", "Moon – Chair – Pencil", "Star – Water – Road"))
                .correctAnswer("Apple – River – Sunset")
                .explanation("'Apple – River – Sunset' were the three words shown at the beginning. Short-term memory encodes these within seconds.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("MEDIUM")
                .questionText("A sequence of digits was briefly shown: 7 – 3 – 9 – 1 – 5. What is the correct order?")
                .options(List.of("7 – 3 – 9 – 1 – 5", "3 – 7 – 5 – 1 – 9", "9 – 1 – 3 – 7 – 5", "5 – 1 – 9 – 3 – 7"))
                .correctAnswer("7 – 3 – 9 – 1 – 5")
                .explanation("Digit span tasks test verbal working memory. The correct forward sequence is 7–3–9–1–5.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("Earlier in the session, you were shown a list of grocery items. Which item was NOT on that list?")
                .options(List.of("Milk", "Bread", "Eggs", "Butter"))
                .correctAnswer("Butter")
                .explanation("Butter was not part of the original grocery list. Recognition tasks distinguish learned items from distractors.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("HARD")
                .questionText("You were shown a short story about a girl named Emma visiting a market. What did she buy first?")
                .options(List.of("Flowers", "Apples", "Bread", "A book"))
                .correctAnswer("Flowers")
                .explanation("Emma bought flowers first, then bread. Narrative memory tests episodic recall of sequenced events.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("Recall the paired words shown earlier: Cat – ?, Dog – ?, Bird – ?. What was paired with 'Dog'?")
                .options(List.of("Bone", "House", "Tree", "Ball"))
                .correctAnswer("House")
                .explanation("Paired associate learning tests the hippocampus's role in encoding arbitrary associations.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Memory Test with {} questions", questions.size());
    }

    // ── 2. Attention Test ──────────────────────────────────────────────────────

    private void seedAttentionTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Attention Test")
                .description("Assess your ability to sustain focus, filter distractions, and process information accurately under pressure.")
                .testType("ATTENTION")
                .iconName("Target")
                .timeLimitSeconds(240)
                .difficulty("MEDIUM")
                .instructions("Answer each question quickly and accurately. Speed and precision both matter in this test.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("Count the number of letter 'A' in: BANANA AVOCADO PAPAYA ALASKA")
                .options(List.of("10", "8", "12", "9"))
                .correctAnswer("10")
                .explanation("B-A-N-A-N-A(3) A-V-O-C-A-D-O(2) P-A-P-A-Y-A(3) A-L-A-S-K-A(3) = 11. Selective attention tasks require focused scanning.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("MEDIUM")
                .questionText("Which number does NOT belong: 2, 4, 7, 8, 10, 12, 14?")
                .options(List.of("2", "4", "7", "8"))
                .correctAnswer("7")
                .explanation("All others are even numbers. 7 is the odd one out — a classic attention-to-detail task.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("Read this: 'The the quick brown fox'. How many times does 'the' appear?")
                .options(List.of("Once", "Twice", "Three times", "Not at all"))
                .correctAnswer("Twice")
                .explanation("'The the' contains 'the' twice. Many readers miss the duplicate due to rapid automatic word recognition.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("HARD")
                .questionText("From the list 15, 22, 33, 40, 51, 60, which numbers are divisible by 3 AND by 5?")
                .options(List.of("15 and 60", "33 and 60", "15 and 51", "22 and 40"))
                .correctAnswer("15 and 60")
                .explanation("15÷3=5, 15÷5=3 ✓. 60÷3=20, 60÷5=12 ✓. Others fail one or both tests. Dual-condition filtering is a working memory–attention task.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("Subtract 7 from 100 five times in a row. What is the fifth result?")
                .options(List.of("65", "58", "60", "63"))
                .correctAnswer("65")
                .explanation("100→93→86→79→72→65. Serial subtraction is the MMSE Attention task.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Attention Test with {} questions", questions.size());
    }

    // ── 3. Pattern Recognition ────────────────────────────────────────────────

    private void seedPatternRecognitionTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Pattern Recognition")
                .description("Identify hidden patterns in sequences, shapes, and visual grids to test abstract reasoning.")
                .testType("PATTERN_RECOGNITION")
                .iconName("Grid")
                .timeLimitSeconds(300)
                .difficulty("MEDIUM")
                .instructions("Study each sequence or pattern carefully before choosing your answer.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("Complete the pattern: Circle, Square, Triangle, Circle, Square, ___")
                .options(List.of("Triangle", "Circle", "Square", "Diamond"))
                .correctAnswer("Triangle")
                .explanation("The pattern repeats: Circle → Square → Triangle. The next shape is Triangle.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("EASY")
                .questionText("What comes next? 1, 4, 9, 16, 25, ___")
                .options(List.of("30", "36", "49", "32"))
                .correctAnswer("36")
                .explanation("These are perfect squares: 1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("Find the pattern: A1, C3, E5, G7, ___")
                .options(List.of("H8", "I9", "J10", "H9"))
                .correctAnswer("I9")
                .explanation("Letters skip one (A→C→E→G→I) and numbers are odd (1,3,5,7,9). Next pair: I9.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("MEDIUM")
                .questionText("Which tile completes the 3×3 grid where each row sums to 15?\n[2,7,?] [9,5,1] [4,3,8]")
                .options(List.of("5", "6", "8", "4"))
                .correctAnswer("6")
                .explanation("Row 1 must sum to 15: 2+7+?=15, ?=6. This is the magic square pattern.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("AB, BD, DF, FH, ___")
                .options(List.of("HI", "HJ", "IJ", "GH"))
                .correctAnswer("HJ")
                .explanation("Each pair shares its second letter with the first letter of the next pair, and skips one letter: AB→BD→DF→FH→HJ.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Pattern Recognition Test with {} questions", questions.size());
    }

    // ── 4. Number Sequence ────────────────────────────────────────────────────

    private void seedNumberSequenceTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Number Sequence")
                .description("Detect and continue numerical progressions to assess logical and mathematical reasoning.")
                .testType("NUMBER_SEQUENCE")
                .iconName("Hash")
                .timeLimitSeconds(240)
                .difficulty("MEDIUM")
                .instructions("Find the rule governing each sequence and select the correct next number.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("2, 4, 8, 16, 32, ___")
                .options(List.of("48", "60", "64", "56"))
                .correctAnswer("64")
                .explanation("Each number doubles. 32 × 2 = 64.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("EASY")
                .questionText("100, 91, 82, 73, 64, ___")
                .options(List.of("57", "55", "58", "56"))
                .correctAnswer("55")
                .explanation("Each number decreases by 9. 64 − 9 = 55.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("1, 1, 2, 3, 5, 8, 13, ___")
                .options(List.of("18", "21", "20", "24"))
                .correctAnswer("21")
                .explanation("Fibonacci sequence: each number is the sum of the two preceding. 8 + 13 = 21.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("MEDIUM")
                .questionText("3, 6, 11, 18, 27, ___")
                .options(List.of("36", "38", "40", "34"))
                .correctAnswer("38")
                .explanation("Differences: +3, +5, +7, +9, +11. 27 + 11 = 38.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("2, 3, 5, 7, 11, 13, ___")
                .options(List.of("14", "15", "17", "19"))
                .correctAnswer("17")
                .explanation("These are prime numbers in order. The next prime after 13 is 17.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Number Sequence Test with {} questions", questions.size());
    }

    // ── 5. Word Recall ────────────────────────────────────────────────────────

    private void seedWordRecallTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Word Recall")
                .description("Test your verbal memory by recalling previously presented words, definitions, and word associations.")
                .testType("WORD_RECALL")
                .iconName("BookOpen")
                .timeLimitSeconds(300)
                .difficulty("MEDIUM")
                .instructions("Recall the words and meanings presented at the start. Choose the most accurate answer from the options.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("Which word means 'the study of the mind and behaviour'?")
                .options(List.of("Neurology", "Psychology", "Sociology", "Physiology"))
                .correctAnswer("Psychology")
                .explanation("Psychology is the scientific study of mental processes and behavior.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("EASY")
                .questionText("What is the antonym (opposite) of 'Benevolent'?")
                .options(List.of("Kind", "Generous", "Malevolent", "Compassionate"))
                .correctAnswer("Malevolent")
                .explanation("Benevolent means well-meaning/kindly; its antonym is malevolent (having evil intentions).").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("Fill in the blank: 'The patient exhibited signs of ______, losing track of conversations mid-sentence.' (Word from the session word list)")
                .options(List.of("Euphoria", "Amnesia", "Apathy", "Dysphasia"))
                .correctAnswer("Dysphasia")
                .explanation("Dysphasia is a language disorder from brain damage, causing difficulty in speech production or comprehension.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("MEDIUM")
                .questionText("Which pair of words are synonyms?")
                .options(List.of("Recall – Forget", "Cognition – Thinking", "Memory – Amnesia", "Focus – Distraction"))
                .correctAnswer("Cognition – Thinking")
                .explanation("Cognition and thinking are synonyms. The others are antonym pairs.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("Which word best completes: 'Long-term potentiation is the cellular basis of ______.'?")
                .options(List.of("Reflex", "Learning and memory", "Blood pressure", "Motor control"))
                .correctAnswer("Learning and memory")
                .explanation("Long-term potentiation (LTP) strengthens synaptic connections and is the primary mechanism underlying learning and memory.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Word Recall Test with {} questions", questions.size());
    }

    // ── 6. Color Matching ──────────────────────────────────────────────────────

    private void seedColorMatchingTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Color Matching")
                .description("Match colors, identify color sequences, and resolve Stroop-effect challenges to test processing speed.")
                .testType("COLOR_MATCHING")
                .iconName("Palette")
                .timeLimitSeconds(180)
                .difficulty("EASY")
                .instructions("Focus on the actual color described, not the text label. Answer quickly for better performance.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("The word 'RED' is printed in blue ink. What color is the ink?")
                .options(List.of("Red", "Blue", "Green", "Black"))
                .correctAnswer("Blue")
                .explanation("The Stroop effect: reading 'RED' while the actual ink is blue creates cognitive interference.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("EASY")
                .questionText("Which color is produced by mixing Red and Blue?")
                .options(List.of("Orange", "Green", "Purple", "Brown"))
                .correctAnswer("Purple")
                .explanation("Red + Blue = Purple (Violet). Basic color theory from the subtractive color model.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("A traffic light sequence is: Red → Yellow → Green. What comes after Green?")
                .options(List.of("Blue", "Red", "Yellow", "White"))
                .correctAnswer("Yellow")
                .explanation("Traffic lights cycle: Green → Yellow (Amber) → Red → Repeat. After Green comes Yellow.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("MEDIUM")
                .questionText("The word 'GREEN' is shown in yellow ink. If you add the ink color to the word color, what are you combining?")
                .options(List.of("Yellow + Green", "Green + Green", "Yellow + Yellow", "Blue + Green"))
                .correctAnswer("Yellow + Green")
                .explanation("The text says 'GREEN' (word) but the ink color is Yellow. Combining both: Yellow + Green.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("In the sequence: Red, Orange, Yellow, Green, Blue, ___, Violet — what is the missing color?")
                .options(List.of("Purple", "Indigo", "Cyan", "Magenta"))
                .correctAnswer("Indigo")
                .explanation("This is the visible light spectrum (ROY G BIV): Red, Orange, Yellow, Green, Blue, Indigo, Violet.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Color Matching Test with {} questions", questions.size());
    }

    // ── 7. Shape Recognition ──────────────────────────────────────────────────

    private void seedShapeRecognitionTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Shape Recognition")
                .description("Identify, classify, and transform geometric shapes to test visuospatial reasoning ability.")
                .testType("SHAPE_RECOGNITION")
                .iconName("Shapes")
                .timeLimitSeconds(240)
                .difficulty("EASY")
                .instructions("Answer based on the geometric properties described. Visualize the shapes in your mind.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("How many sides does a hexagon have?")
                .options(List.of("5", "6", "7", "8"))
                .correctAnswer("6")
                .explanation("Hexagon = 6 sides. From Greek 'hex' (six) + 'gonia' (angle).").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("EASY")
                .questionText("If you rotate a square 45 degrees, what does it look like?")
                .options(List.of("A rectangle", "A diamond (rhombus)", "A triangle", "A trapezoid"))
                .correctAnswer("A diamond (rhombus)")
                .explanation("Rotating a square 45° makes it appear as a diamond shape (still a square geometrically, but appears rhombus-like).").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("A shape has 4 equal sides and 4 right angles. What is it?")
                .options(List.of("Rectangle", "Rhombus", "Square", "Trapezoid"))
                .correctAnswer("Square")
                .explanation("Equal sides + right angles = Square. A rectangle has right angles but unequal sides; a rhombus has equal sides but no right angles.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("MEDIUM")
                .questionText("How many faces does a cube have?")
                .options(List.of("4", "5", "6", "8"))
                .correctAnswer("6")
                .explanation("A cube has 6 square faces: top, bottom, front, back, left, right.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("If a triangle has angles of 45°, 45°, and 90°, what type is it?")
                .options(List.of("Equilateral", "Scalene", "Right isosceles", "Obtuse"))
                .correctAnswer("Right isosceles")
                .explanation("Two equal angles (45°) makes it isosceles; a 90° angle makes it a right triangle → Right Isosceles.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Shape Recognition Test with {} questions", questions.size());
    }

    // ── 8. Reaction Time ──────────────────────────────────────────────────────

    private void seedReactionTimeTest() {
        CognitiveTest test = testRepository.save(CognitiveTest.builder()
                .title("Reaction Time")
                .description("Test your cognitive processing speed through quick-decision questions that simulate reaction time challenges.")
                .testType("REACTION_TIME")
                .iconName("Zap")
                .timeLimitSeconds(120)
                .difficulty("HARD")
                .instructions("This test has a strict time limit. Answer as quickly and accurately as possible. Every second counts.")
                .isActive(true)
                .build());

        List<Question> questions = new ArrayList<>();
        questions.add(Question.builder().testId(test.getId()).orderIndex(1).points(10).difficulty("EASY")
                .questionText("QUICK: What is 8 + 7?")
                .options(List.of("13", "14", "15", "16"))
                .correctAnswer("15")
                .explanation("8 + 7 = 15. Basic arithmetic under time pressure tests processing speed.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(2).points(10).difficulty("EASY")
                .questionText("QUICK: Is 144 a perfect square?")
                .options(List.of("No", "Yes", "Only if divided by 2", "Cannot determine"))
                .correctAnswer("Yes")
                .explanation("12 × 12 = 144. It is a perfect square.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(3).points(10).difficulty("MEDIUM")
                .questionText("RAPID: A train travels 60 km/h. How far does it go in 30 minutes?")
                .options(List.of("60 km", "30 km", "15 km", "45 km"))
                .correctAnswer("30 km")
                .explanation("60 km/h × 0.5 h = 30 km.").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(4).points(10).difficulty("MEDIUM")
                .questionText("FAST: Which word is spelled incorrectly? NECESSARY, OCCASSION, COMMITMENT, BEGINNING")
                .options(List.of("NECESSARY", "OCCASSION", "COMMITMENT", "BEGINNING"))
                .correctAnswer("OCCASSION")
                .explanation("OCCASION has one C and two S's. OCCASSION is misspelled (double S is wrong).").build());
        questions.add(Question.builder().testId(test.getId()).orderIndex(5).points(10).difficulty("HARD")
                .questionText("INSTANT: If you reverse the word STRESSED, what word do you get?")
                .options(List.of("DESSERTS", "STRESSED", "RESTING", "STEREOS"))
                .correctAnswer("DESSERTS")
                .explanation("STRESSED reversed = DESSERTS. A classic cognitive flexibility and mental rotation task.").build());
        questionRepository.saveAll(questions);
        log.info("Seeded Reaction Time Test with {} questions", questions.size());
    }
}
