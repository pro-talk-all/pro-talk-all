package com.ssafy.ipv6.backend.domain.vocab.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "deck_word_map")
@EntityListeners(AuditingEntityListener.class)
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class DeckWordMapEntity {

    //단어맵 PK
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long deckWordId;

    /* Auditing */
    //추가일
    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime addedAt;

    //추가자
    @CreatedBy
    @Column(columnDefinition = "BINARY(16)")
    private UUID addedBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "deck_id")
    private DeckEntity deck;

    @JoinColumn(name = "word_id")
    @ManyToOne(fetch = FetchType.LAZY)
    private WordEntity word;

    @Builder
    public DeckWordMapEntity(DeckEntity deck, WordEntity word) {
        this.deck = deck;
        this.word = word;
    }
}
