package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckEditResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserDeckSubscriptionRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserWordCardRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UserDeckEditor {

  private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
  private final UserWordCardRepository userWordCardRepository;
  private final WordRepository wordRepository;

  DeckEditResponseDto getEditInfo(UUID subscriptionId, UUID userId) {
    UserDeckSubscriptionEntity subscription = findActiveSubscriptionOrThrow(subscriptionId, userId);
    DeckEntity deck = subscription.getDeck();
    validateEditableDeck(deck);

    List<WordSearchResponseDto> inDeck =
        userWordCardRepository.findActiveWordsInDeck(subscriptionId);
    List<WordSearchResponseDto> notInDeck =
        userWordCardRepository.findWordsNotInDeck(subscriptionId);

    return DeckEditResponseDto.builder()
        .deckTitle(deck.getDeckTitle())
        .deckType(deck.getDeckType())
        .inDeck(inDeck)
        .notInDeck(notInDeck)
        .build();
  }

  void updateWords(UUID subscriptionId, UUID userId, DeckUpdateRequestDto request) {
    UserDeckSubscriptionEntity subscription = findActiveSubscriptionOrThrow(subscriptionId, userId);
    DeckEntity deck = subscription.getDeck();
    validateEditableDeck(deck);
    validateDeckOwner(deck, userId);
    updatePrivateDeckTitle(deck, request.getDeckTitle());

    Set<Long> requestedWordIds =
        DeckWordSelection.validateRequiredUniqueWordIds(request.getWordIds());
    Set<Long> existingWordIds =
        userWordCardRepository.findActiveWordIdsBySubscription(subscriptionId);

    addWords(
        subscription,
        subscriptionId,
        DeckWordSelection.subtract(requestedWordIds, existingWordIds));
    removeWords(
        subscription,
        subscriptionId,
        deck,
        DeckWordSelection.subtract(existingWordIds, requestedWordIds));
  }

  private UserDeckSubscriptionEntity findActiveSubscriptionOrThrow(
      UUID subscriptionId, UUID userId) {
    return userDeckSubscriptionRepository
        .findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(subscriptionId, userId)
        .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));
  }

  private WordEntity findWordOrThrow(Long wordId) {
    return wordRepository
        .findById(wordId)
        .orElseThrow(() -> new CustomException(ErrorCode.WORD_NOT_FOUND));
  }

  private void validateEditableDeck(DeckEntity deck) {
    if (deck.getDeckType() == DeckType.SHARED) {
      throw new CustomException(ErrorCode.DECK_EDIT_FORBIDDEN);
    }
  }

  private void validateDeckOwner(DeckEntity deck, UUID userId) {
    if (!userId.equals(deck.getOwnerUserId())) {
      throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
    }
  }

  private void updatePrivateDeckTitle(DeckEntity deck, String newTitle) {
    if (deck.getDeckType() != DeckType.PRIVATE || newTitle == null) {
      return;
    }

    validateRequiredTitle(newTitle);
    if (!Objects.equals(deck.getDeckTitle(), newTitle)) {
      deck.updateTitle(newTitle);
    }
  }

  private void validateRequiredTitle(String title) {
    if (title == null || title.isBlank()) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }
  }

  private void addWords(
      UserDeckSubscriptionEntity subscription, UUID subscriptionId, Set<Long> addWordIds) {
    for (Long wordId : addWordIds) {
      WordEntity word = findWordOrThrow(wordId);
      Optional<UserWordCardEntity> existing =
          userWordCardRepository.findByUserDeckSubscription_SubscriptionIdAndWord_WordId(
              subscriptionId, wordId);

      existing.ifPresentOrElse(
          UserWordCardEntity::activate,
          () -> userWordCardRepository.save(UserWordCardEntity.create(subscription, word, true)));
    }
  }

  private void removeWords(
      UserDeckSubscriptionEntity subscription,
      UUID subscriptionId,
      DeckEntity deck,
      Set<Long> removeWordIds) {
    if (removeWordIds.isEmpty()) {
      return;
    }

    List<Long> removeWordIdList = new ArrayList<>(removeWordIds);
    if (deck.getDeckType() == DeckType.PRIVATE) {
      userWordCardRepository.deleteAllByUserDeckSubscriptionAndWord_WordIdIn(
          subscription, removeWordIdList);
      return;
    }

    List<UserWordCardEntity> cards =
        userWordCardRepository.findAllByUserDeckSubscription_SubscriptionIdAndWord_WordIdIn(
            subscriptionId, removeWordIdList);
    for (UserWordCardEntity card : cards) {
      if (card.isCustomAdded()) {
        userWordCardRepository.delete(card);
      } else {
        card.suspend();
      }
    }
  }
}
