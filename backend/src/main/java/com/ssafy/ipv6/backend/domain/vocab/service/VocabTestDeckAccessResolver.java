package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserDeckSubscriptionRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserWordCardRepository;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class VocabTestDeckAccessResolver {

  private final DeckRepository deckRepository;
  private final DeckWordMapRepository deckWordMapRepository;
  private final CompanyRepository companyRepository;
  private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
  private final UserWordCardRepository userWordCardRepository;

  DeckEntity resolveAccessibleDeck(UUID deckId, LoginUserDto user) {
    DeckEntity deck = checkDeckValidation(deckId, user.getCompanyId());
    checkAccessAuthority(deck, user);
    return deck;
  }

  List<Long> getTestWordIds(DeckEntity deck, LoginUserDto user) {
    UUID deckId = deck.getDeckId();
    if (deck.getDeckType() == DeckType.PRIVATE) {
      UserDeckSubscriptionEntity subscription =
          userDeckSubscriptionRepository
              .findByUser_UserIdAndDeck_DeckId(user.getUserId(), deckId)
              .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

      return userWordCardRepository
          .findActiveWordIdsBySubscription(subscription.getSubscriptionId())
          .stream()
          .toList();
    }

    return deckWordMapRepository.findAllByDeck_DeckId(deckId).stream()
        .map(DeckWordMapEntity::getWord)
        .map(word -> word.getWordId())
        .toList();
  }

  private DeckEntity checkDeckValidation(UUID deckId, UUID companyId) {
    if (companyId != null) {
      companyRepository
          .findByCompanyId(companyId)
          .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));
    }

    return deckRepository
        .findById(deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));
  }

  private void checkAccessAuthority(DeckEntity deck, LoginUserDto user) {
    UserRole role = user.getRole();
    if (role == UserRole.SERVICEADMIN || role == UserRole.COMPANYADMIN) {
      return;
    }

    DeckType deckType = deck.getDeckType();
    if (deckType == DeckType.SHARED) {
      if (deck.getOwnerCompanyId() == null
          || !Objects.equals(user.getCompanyId(), deck.getOwnerCompanyId())) {
        throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
      }
    } else if (deckType == DeckType.PRIVATE) {
      if (!Objects.equals(deck.getOwnerUserId(), user.getUserId())) {
        throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
      }
    }

    userDeckSubscriptionRepository
        .findByUser_UserIdAndDeck_DeckId(user.getUserId(), deck.getDeckId())
        .orElseThrow(() -> new CustomException(ErrorCode.FORBIDDEN_ACCESS));
  }
}
