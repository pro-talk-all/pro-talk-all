package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "user_deck_subscriptions")
@Getter
@EntityListeners(AuditingEntityListener.class)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class UserDeckSubscriptionEntity extends BaseEntity {

  // 구독 PK
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID subscriptionId;

  // 동기화 시점 템플릿 버전
  private Integer templateVersion;

  // 활성화 여부(기본: true)
  private boolean isActive = true;

  // 마지막 동기화일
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
    if (templateVersion == null) {
      templateVersion = 0;
    }
  }

  @Builder(access = AccessLevel.PRIVATE)
  private UserDeckSubscriptionEntity(UserEntity user, DeckEntity deck) {
    this.user = user;
    this.deck = deck;
  }

  // static factory
  public static UserDeckSubscriptionEntity create(UserEntity user, DeckEntity deck) {
    return UserDeckSubscriptionEntity.builder().user(user).deck(deck).build();
  }

  // 재구독
  public void activate() {
    this.isActive = true;
    this.lastSyncedAt = LocalDateTime.now();
  }

  // 구독 취소
  public void deactivate() {
    this.isActive = false;
  }

  // 동기화
  public void syncToVersion(Integer deckVersion) {
    this.templateVersion = deckVersion;
    this.lastSyncedAt = LocalDateTime.now();
  }
}
