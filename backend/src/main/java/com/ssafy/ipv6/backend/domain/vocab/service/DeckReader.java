package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DeckReader {

  private final DeckRepository deckRepository;
  private final DeckWordMapRepository deckWordMapRepository;

  DeckSearchListResponseDto searchAccessibleDecks(LoginUserDto loginUser) {
    if (loginUser.getCompanyId() == null) {
      return DeckSearchListResponseDto.from(
          deckRepository.findAccessibleDecksForGeneralUser(loginUser.getUserId()));
    }

    return DeckSearchListResponseDto.from(
        deckRepository.findAccessibleDecksForCompanyUser(
            loginUser.getUserId(), loginUser.getCompanyId()));
  }

  DeckSearchListResponseDto searchSubscribedDecks(UUID userId) {
    List<DeckSearchResponseDto> decks =
        deckRepository.findSubscribedDecks(userId).stream()
            .map(
                projection ->
                    new DeckSearchResponseDto(
                        projection.getSubscriptionId(),
                        projection.getDeckId(),
                        projection.getDeckTitle(),
                        projection.getDeckType(),
                        projection.getOwnerName(),
                        projection.getDeckReqStudyCount(),
                        projection.getCorrectCount() == null
                            ? 0
                            : projection.getCorrectCount().intValue(),
                        projection.getTotalWordCount(),
                        projection.getMyWordCount(),
                        null,
                        projection.getCreateDate(),
                        projection.getMyDeckVersion(),
                        projection.getHasUpdate()))
            .toList();

    return DeckSearchListResponseDto.from(decks);
  }

  DeckSearchListResponseDto searchAdminDecks(LoginUserDto loginUser) {
    if (loginUser.getRole() == UserRole.SERVICEADMIN) {
      return DeckSearchListResponseDto.from(deckRepository.findOfficialDecksByServiceAdmin());
    }

    if (loginUser.getRole() == UserRole.COMPANYADMIN) {
      return DeckSearchListResponseDto.from(
          deckRepository.findSharedDecksByCompany(loginUser.getCompanyId()));
    }

    throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
  }

  WordSearchListResponseDto getWords(UUID deckId) {
    findDeckOrThrow(deckId);

    List<WordSearchResponseDto> words =
        deckWordMapRepository.findAllByDeck_DeckId(deckId).stream()
            .map(DeckWordMapEntity::getWord)
            .map(WordSearchResponseDto::fromEntity)
            .toList();

    return WordSearchListResponseDto.from(words);
  }

  private DeckEntity findDeckOrThrow(UUID deckId) {
    return deckRepository
        .findById(deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));
  }
}
