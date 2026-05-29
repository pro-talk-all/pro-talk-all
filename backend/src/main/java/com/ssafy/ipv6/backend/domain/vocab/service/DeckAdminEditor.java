package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.AdminDeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckEditResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DeckAdminEditor {

  private final DeckRepository deckRepository;
  private final WordRepository wordRepository;
  private final DeckWordMapRepository deckWordMapRepository;
  private final DeckTestAttemptResetter deckTestAttemptResetter;

  DeckEditResponseDto getEditInfo(UUID deckId) {
    DeckEntity deck = findDeckOrThrow(deckId);
    List<DeckWordMapEntity> deckWordMaps = deckWordMapRepository.findAllByDeck_DeckId(deckId);
    Set<Long> inDeckWordIds = DeckWordSelection.toWordIdSet(deckWordMaps);

    List<WordSearchResponseDto> inDeck = new ArrayList<>();
    List<WordSearchResponseDto> notInDeck = new ArrayList<>();
    for (WordEntity word : wordRepository.findAll()) {
      if (inDeckWordIds.contains(word.getWordId())) {
        inDeck.add(WordSearchResponseDto.fromEntity(word));
      } else {
        notInDeck.add(WordSearchResponseDto.fromEntity(word));
      }
    }

    return DeckEditResponseDto.builder()
        .deckTitle(deck.getDeckTitle())
        .deckReqStudyCount(deck.getDeckReqStudyCount())
        .inDeck(inDeck)
        .notInDeck(notInDeck)
        .build();
  }

  void update(UUID deckId, AdminDeckUpdateRequestDto request) {
    DeckEntity deck = findDeckOrThrow(deckId);
    validateRequiredTitle(request.getDeckTitle());

    if (deck.getDeckType() == DeckType.OFFICIAL && request.getDeckReqStudyCount() != null) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }

    boolean isMetaChanged = hasMetadataChanged(deck, request);
    Set<Long> requestedWordIds =
        DeckWordSelection.validateRequiredUniqueWordIds(request.getWordIds());
    Set<Long> existingWordIds =
        DeckWordSelection.toWordIdSet(deckWordMapRepository.findAllByDeck_DeckId(deckId));

    DeckWordSelection.validateSharedRequiredStudyCount(
        deck.getDeckType(), request.getDeckReqStudyCount(), requestedWordIds.size());

    Set<Long> removeWordIds = DeckWordSelection.subtract(existingWordIds, requestedWordIds);
    Set<Long> addWordIds = DeckWordSelection.subtract(requestedWordIds, existingWordIds);
    boolean isWordChanged = !removeWordIds.isEmpty() || !addWordIds.isEmpty();

    updateMetadata(deck, request, isMetaChanged);
    removeWords(deckId, removeWordIds);
    addWords(deck, addWordIds);
    updateVersionIfChanged(deck, requestedWordIds.size(), isMetaChanged, isWordChanged);
    resetSharedDeckAttemptsIfChanged(deck, deckId, isMetaChanged, isWordChanged);
  }

  private DeckEntity findDeckOrThrow(UUID deckId) {
    return deckRepository
        .findById(deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));
  }

  private WordEntity findWordOrThrow(Long wordId) {
    return wordRepository
        .findById(wordId)
        .orElseThrow(() -> new CustomException(ErrorCode.WORD_NOT_FOUND));
  }

  private void validateRequiredTitle(String title) {
    if (title == null || title.isBlank()) {
      throw new CustomException(ErrorCode.INVALID_INPUT);
    }
  }

  private boolean hasMetadataChanged(DeckEntity deck, AdminDeckUpdateRequestDto request) {
    if (deck.getDeckType() == DeckType.OFFICIAL) {
      return !Objects.equals(deck.getDeckTitle(), request.getDeckTitle());
    }

    return !Objects.equals(deck.getDeckTitle(), request.getDeckTitle())
        || !Objects.equals(deck.getDeckReqStudyCount(), request.getDeckReqStudyCount());
  }

  private void updateMetadata(
      DeckEntity deck, AdminDeckUpdateRequestDto request, boolean isMetaChanged) {
    if (!isMetaChanged) {
      return;
    }

    if (deck.getDeckType() == DeckType.OFFICIAL) {
      deck.updateTitle(request.getDeckTitle());
      return;
    }

    deck.update(request.getDeckTitle(), request.getDeckReqStudyCount());
  }

  private void removeWords(UUID deckId, Set<Long> removeWordIds) {
    if (!removeWordIds.isEmpty()) {
      deckWordMapRepository.deleteAllByDeck_DeckIdAndWord_WordIdIn(deckId, removeWordIds);
    }
  }

  private void addWords(DeckEntity deck, Set<Long> addWordIds) {
    for (Long wordId : addWordIds) {
      WordEntity word = findWordOrThrow(wordId);
      deckWordMapRepository.save(DeckWordMapEntity.builder().deck(deck).word(word).build());
    }
  }

  private void updateVersionIfChanged(
      DeckEntity deck, int wordsCount, boolean isMetaChanged, boolean isWordChanged) {
    if (isMetaChanged || isWordChanged) {
      deck.updateWordsCount(wordsCount);
      deck.increaseVersion();
    }
  }

  private void resetSharedDeckAttemptsIfChanged(
      DeckEntity deck, UUID deckId, boolean isMetaChanged, boolean isWordChanged) {
    if (deck.getDeckType() == DeckType.SHARED && (isMetaChanged || isWordChanged)) {
      deckTestAttemptResetter.resetByDeckId(deckId);
    }
  }
}
