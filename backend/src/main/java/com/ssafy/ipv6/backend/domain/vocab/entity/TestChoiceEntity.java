package com.ssafy.ipv6.backend.domain.vocab.entity;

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
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 시험 문제 선택지 Entity */
@Entity
@Table(name = "test_choices")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class TestChoiceEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long testChoiceId;

  private Integer testChoiceNum; // 번호

  @Column(columnDefinition = "TEXT")
  private String testChoiceContent; // 내용

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "test_question_id", nullable = false)
  private TestQuestionEntity testQuestion;
}
