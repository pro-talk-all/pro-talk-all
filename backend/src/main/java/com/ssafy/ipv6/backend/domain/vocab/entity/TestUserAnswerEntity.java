package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 사용자 입력값 기록 Entity */
@Entity
@Table(name = "test_user_answers")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder
public class TestUserAnswerEntity extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long testUserAnswerId;

  @Column(nullable = false)
  private Integer testUserAnswer; // 사용자가 선택한 정답 번호

  private boolean isCorrect; // 정답 여부

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "test_attempt_id", nullable = false)
  private TestAttemptEntity testAttempt;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "test_question_id", nullable = false)
  private TestQuestionEntity testQuestion;
}
