package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.CardStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "user_word_cards")
@Getter
@EntityListeners(AuditingEntityListener.class)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class UserWordCardEntity extends BaseEntity {

  // 사용자 단어 카드 PK
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID wordCardId;

  // 상태 - active(활성), suspended(보류, soft delete)
  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private CardStatus status;

  // 커스텀 여부 (사용자가 추가한 경우)
  private boolean isCustomAdded;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "word_id")
  private WordEntity word;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "subscription_id")
  private UserDeckSubscriptionEntity userDeckSubscription;

  // 추후 확장
  //    private int wordCardProficiency; //숙련도
  //    private LocalDateTime nextReviewAt; //다음 공부 일자
  //    private LocalDateTime lastStudiedAt; //마지막 공부 시각

  /* 단어카드 등록 시 기본값 설정 */
  @PrePersist
  private void prePersist() {
    if (status == null) {
      status = CardStatus.ACTIVE;
    }
  }

  @Builder(access = AccessLevel.PRIVATE)
  private UserWordCardEntity(
      WordEntity word, UserDeckSubscriptionEntity subscription, boolean isCustomAdded) {
    this.word = word;
    this.userDeckSubscription = subscription;
    this.isCustomAdded = isCustomAdded;
  }

  // static factory
  public static UserWordCardEntity create(
      UserDeckSubscriptionEntity subscription, WordEntity word, boolean isCustomAdded) {
    return UserWordCardEntity.builder()
        .subscription(subscription)
        .word(word)
        .isCustomAdded(isCustomAdded)
        .build();
  }

  public void activate() {
    this.status = CardStatus.ACTIVE;
  }

  public void suspend() {
    this.status = CardStatus.SUSPENDED;
  }
}
