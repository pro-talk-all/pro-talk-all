package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

final class DeckWordSelection {

  private static final int MAX_WORDS_PER_DECK = 50;

  private DeckWordSelection() {}

  static void validateMaxWordsPerDeck(int wordCount) {
    if (wordCount > MAX_WORDS_PER_DECK) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }
  }

  static void validateSharedRequiredStudyCount(
      DeckType deckType, Integer requiredStudyCount, int wordsCount) {
    if (deckType != DeckType.SHARED) {
      return;
    }

    if (requiredStudyCount == null || requiredStudyCount > wordsCount) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }
  }

  static Set<Long> validateRequiredUniqueWordIds(List<Long> wordIds) {
    validateRequiredWordIds(wordIds);
    return validateUniqueWordIds(wordIds);
  }

  static Set<Long> toWordIdSet(List<DeckWordMapEntity> deckWordMaps) {
    return deckWordMaps.stream().map(map -> map.getWord().getWordId()).collect(Collectors.toSet());
  }

  static Set<Long> subtract(Set<Long> source, Set<Long> excluded) {
    return source.stream().filter(id -> !excluded.contains(id)).collect(Collectors.toSet());
  }

  static Map<Long, UserWordCardEntity> toLatestCardByWordId(List<UserWordCardEntity> cards) {
    return cards.stream()
        .collect(
            Collectors.toMap(
                card -> card.getWord().getWordId(),
                card -> card,
                (left, right) -> {
                  if (left.getCreatedAt() == null) {
                    return right;
                  }
                  if (right.getCreatedAt() == null) {
                    return left;
                  }
                  return left.getCreatedAt().isAfter(right.getCreatedAt()) ? left : right;
                }));
  }

  private static void validateRequiredWordIds(List<Long> wordIds) {
    if (wordIds == null || wordIds.isEmpty()) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }
  }

  private static Set<Long> validateUniqueWordIds(List<Long> wordIds) {
    Set<Long> uniqueWordIds = new HashSet<>(wordIds);
    if (uniqueWordIds.size() != wordIds.size()) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }
    return uniqueWordIds;
  }
}
