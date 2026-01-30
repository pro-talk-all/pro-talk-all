package com.ssafy.ipv6.backend.domain.vocab.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 시험 문제 Entity
 */
@Entity
@Table(name = "test_questions")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class TestQuestionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long testQuestionId;

    @Column(columnDefinition = "TEXT")
    private String testQuestionContent;

    private Integer correctAnswer; //정답 번호

    private Integer userAnswer; //사용자 선택 번호

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_id", nullable = false)
    private WordEntity word;

    @ManyToOne
    @JoinColumn(name = "test_attempt_id", nullable = false)
    private TestAttemptEntity testAttempt;
}
