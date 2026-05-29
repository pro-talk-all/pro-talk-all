package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DeckCreator {

  private final DeckRepository deckRepository;
  private final WordRepository wordRepository;
  private final DeckWordMapRepository deckWordMapRepository;

  DeckCreateResponseDto create(LoginUserDto loginUser, DeckCreateRequestDto request) {
    DeckCreationScope creationScope = DeckCreationScope.from(loginUser, request);
    List<Long> wordIds = request.getWordIds();
    DeckWordSelection.validateRequiredUniqueWordIds(wordIds);
    DeckWordSelection.validateMaxWordsPerDeck(wordIds.size());

    int wordsCount = findAllWordsOrThrow(wordIds).size();
    DeckWordSelection.validateSharedRequiredStudyCount(
        creationScope.deckType(), creationScope.deckReqStudyCount(), wordsCount);

    DeckEntity savedDeck = deckRepository.save(buildDeck(request, creationScope, wordsCount));
    List<DeckWordMapEntity> deckWordMaps = saveDeckWordMaps(savedDeck, wordIds);

    return new DeckCreateResponseDto(
        savedDeck.getDeckId(),
        savedDeck.getDeckTitle(),
        savedDeck.getDeckType(),
        deckWordMaps.size());
  }

  private DeckEntity buildDeck(
      DeckCreateRequestDto request, DeckCreationScope creationScope, int wordsCount) {
    return DeckEntity.builder()
        .deckTitle(request.getDeckTitle())
        .deckType(creationScope.deckType())
        .deckReqStudyCount(creationScope.deckReqStudyCount())
        .wordsCount(wordsCount)
        .ownerUserId(creationScope.ownerUserId())
        .ownerCompanyId(creationScope.ownerCompanyId())
        .build();
  }

  private List<DeckWordMapEntity> saveDeckWordMaps(DeckEntity deck, List<Long> wordIds) {
    List<DeckWordMapEntity> deckWordMaps = new ArrayList<>();
    for (Long wordId : wordIds) {
      WordEntity word = wordRepository.getReferenceById(wordId);
      deckWordMaps.add(DeckWordMapEntity.builder().deck(deck).word(word).build());
    }

    return deckWordMapRepository.saveAll(deckWordMaps);
  }

  private List<WordEntity> findAllWordsOrThrow(List<Long> wordIds) {
    List<WordEntity> words = wordRepository.findAllById(wordIds);
    if (words.size() != wordIds.size()) {
      throw new CustomException(ErrorCode.WORD_NOT_FOUND);
    }
    return words;
  }
}
