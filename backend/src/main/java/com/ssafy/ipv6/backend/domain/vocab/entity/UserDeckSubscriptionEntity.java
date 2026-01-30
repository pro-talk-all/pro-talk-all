package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "user_deck_subscriptions")
@EntityListeners(AuditingEntityListener.class)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class UserDeckSubscriptionEntity {

    //정적 팩토리 메서드 패턴
    public static UserDeckSubscriptionEntity create(
        UserEntity user,
        DeckEntity deck
    ) {
        UserDeckSubscriptionEntity sub = new UserDeckSubscriptionEntity();
        sub.user = user;
        sub.deck = deck;
        return sub;
    }

    //구독 PK
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID subscriptionId;

    //동기화 시점 템플릿 버전
    private Integer templateVersion;

    //활성화 여부(기본: true)
    private boolean isActive = true;

    //생성일
    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    //마지막 동기화일
    private LocalDateTime lastSyncedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private UserEntity user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "deck_id")
    private DeckEntity deck;

    /* 구독 생성 시 기본값 설정 */
    @PrePersist
    private void initDefaults() {
        if(templateVersion == null) {
            templateVersion = 0;
        }
    }
}
