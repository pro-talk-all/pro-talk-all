package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserDeckSubscriptionRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserWordCardRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DeckSubscriptionManager {

  private final DeckRepository deckRepository;
  private final DeckWordMapRepository deckWordMapRepository;
  private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
  private final UserRepository userRepository;
  private final UserWordCardRepository userWordCardRepository;
  private final DeckSubscriptionSynchronizer deckSubscriptionSynchronizer;

  UUID subscribe(UUID userId, MyDeckCreateRequestDto request) {
    UUID deckId = request.getDeckId();
    DeckEntity deck = findDeckOrThrow(deckId);
    validatePrivateDeckOwner(deck, userId);

    Optional<UserDeckSubscriptionEntity> existingSubscription =
        userDeckSubscriptionRepository.findByUser_UserIdAndDeck_DeckId(userId, deckId);

    return existingSubscription
        .map(this::reactivateSubscription)
        .orElseGet(() -> createSubscription(userId, deck));
  }

  void unsubscribe(UUID userId, UUID deckId) {
    DeckEntity deck = findDeckOrThrow(deckId);
    UserDeckSubscriptionEntity subscription = findSubscriptionOrThrow(userId, deckId);

    if (deck.getDeckType() == DeckType.PRIVATE) {
      validatePrivateDeckOwner(deck, userId);
      userWordCardRepository.deleteAllByUserDeckSubscription(subscription);
      userDeckSubscriptionRepository.delete(subscription);
      deckWordMapRepository.deleteAllByDeck_DeckId(deckId);
      deckRepository.delete(deck);
      return;
    }

    subscription.deactivate();
  }

  boolean sync(UUID userId, UUID subscriptionId) {
    UserDeckSubscriptionEntity subscription = findActiveSubscriptionOrThrow(subscriptionId, userId);
    return deckSubscriptionSynchronizer.sync(subscription, userId);
  }

  private DeckEntity findDeckOrThrow(UUID deckId) {
    return deckRepository
        .findById(deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));
  }

  private UserDeckSubscriptionEntity findSubscriptionOrThrow(UUID userId, UUID deckId) {
    return userDeckSubscriptionRepository
        .findByUser_UserIdAndDeck_DeckId(userId, deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));
  }

  private UserDeckSubscriptionEntity findActiveSubscriptionOrThrow(
      UUID subscriptionId, UUID userId) {
    return userDeckSubscriptionRepository
        .findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(subscriptionId, userId)
        .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));
  }

  private void validatePrivateDeckOwner(DeckEntity deck, UUID userId) {
    if (deck.getDeckType() != DeckType.PRIVATE) {
      return;
    }

    if (deck.getOwnerUserId() == null || !deck.getOwnerUserId().equals(userId)) {
      throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
    }
  }

  private UUID reactivateSubscription(UserDeckSubscriptionEntity subscription) {
    if (subscription.isActive()) {
      throw new CustomException(ErrorCode.DUPLICATE_SUBSCRIBE);
    }

    subscription.activate();
    return subscription.getSubscriptionId();
  }

  private UUID createSubscription(UUID userId, DeckEntity deck) {
    UserEntity user = userRepository.getReferenceById(userId);
    UserDeckSubscriptionEntity subscription =
        userDeckSubscriptionRepository.save(UserDeckSubscriptionEntity.create(user, deck));

    List<UserWordCardEntity> userWordCards =
        deckWordMapRepository.findAllByDeck_DeckId(deck.getDeckId()).stream()
            .map(map -> UserWordCardEntity.create(subscription, map.getWord(), false))
            .toList();
    userWordCardRepository.saveAll(userWordCards);

    return subscription.getSubscriptionId();
  }
}
