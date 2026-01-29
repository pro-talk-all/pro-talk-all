package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.domain.vocab.entity.enums.CardStatus;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "dict_user_word_card")
@EntityListeners(AuditingEntityListener.class)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class UserWordCardEntity {

    //사용자 단어 카드 PK
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID wordCardId;

    //상태 - active(활성), suspended(보류, soft delete)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CardStatus status;

    //추가일
    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime addedAt;

    //커스텀 여부 (사용자가 추가한 경우)
    private boolean isCustomAdded;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_id")
    private WordEntity word;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subscription_id")
    private UserDeckSubscriptionEntity userDeckSubscription;

    //추후 확장
//    private int wordCardProficiency; //숙련도
//    private LocalDateTime nextReviewAt; //다음 공부 일자
//    private LocalDateTime lastStudiedAt; //마지막 공부 시각

    /* 단어카드 등록 시 기본값 설정 */
    @PrePersist
    private void prePersist() {
        if(status == null) {
            status = CardStatus.ACTIVE;
        }
    }

}
