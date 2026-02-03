package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * 시험 시도 Entity
 */
@Entity
@Table(name = "test_attempts")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder
public class TestAttemptEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID testAttemptId;

    private Integer correctCount;

    private boolean isPassed = false; //통과여부

//    private LocalDateTime testAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "deck_id", nullable = false)
    private DeckEntity deck;
}
