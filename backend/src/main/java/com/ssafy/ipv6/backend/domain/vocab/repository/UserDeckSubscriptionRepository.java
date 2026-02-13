package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserDeckSubscriptionRepository
    extends JpaRepository<UserDeckSubscriptionEntity, UUID> {

  // 내 단어장에 이미 있는지 확인 (재구독, Soft Delete 복구용)
  Optional<UserDeckSubscriptionEntity> findByUser_UserIdAndDeck_DeckId(UUID userId, UUID deckId);

  // 구독한 단어장 단어 목록 조회
  Optional<UserDeckSubscriptionEntity> findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(
      UUID subscriptionId, UUID userId);
}
