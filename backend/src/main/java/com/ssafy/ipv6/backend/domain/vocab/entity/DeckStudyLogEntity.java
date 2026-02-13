package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/** 단어장 공부 로그 Entity */
@Entity
@Table(name = "deck_study_log")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class DeckStudyLogEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long deckStudyLogId;

  private LocalDateTime studyAt; // 공부시각

  private Integer studyDuration; // 공부시간

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "deck_id", nullable = false)
  private DeckEntity deck;

  @ManyToOne
  @JoinColumn(name = "user_id", nullable = false)
  private UserEntity user;
}
