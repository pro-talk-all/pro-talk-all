package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "deck_word_map")
@EntityListeners(AuditingEntityListener.class)
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class DeckWordMapEntity extends BaseEntity {

  // 단어맵 PK
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long deckWordId;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "deck_id")
  private DeckEntity deck;

  @JoinColumn(name = "word_id")
  @ManyToOne(fetch = FetchType.LAZY)
  private WordEntity word;

  @Builder
  private DeckWordMapEntity(DeckEntity deck, WordEntity word) {
    this.deck = deck;
    this.word = word;
  }
}
