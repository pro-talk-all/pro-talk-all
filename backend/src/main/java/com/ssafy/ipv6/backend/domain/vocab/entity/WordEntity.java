package com.ssafy.ipv6.backend.domain.vocab.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "words")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class WordEntity {

  // 단어 PK
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long wordId;

  // 단어명
  @Column(length = 50)
  private String wordTerm;

  // 설명
  @Column(columnDefinition = "TEXT")
  private String wordDescription; // 설명

  // 예문
  @Column(columnDefinition = "TEXT")
  private String wordExampleSentence;
}
