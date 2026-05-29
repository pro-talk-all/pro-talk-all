package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.CardStatus;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserWordCardRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DeckSubscriptionSynchronizer {

  private final DeckWordMapRepository deckWordMapRepository;
  private final UserWordCardRepository userWordCardRepository;
  private final WordRepository wordRepository;
  private final DeckTestAttemptResetter deckTestAttemptResetter;

  boolean sync(UserDeckSubscriptionEntity subscription, UUID userId) {
    DeckEntity deck = subscription.getDeck();

    if (deck.getDeckVersion().equals(subscription.getTemplateVersion())) {
      return false;
    }

    List<DeckWordMapEntity> deckWordMaps =
        deckWordMapRepository.findAllByDeck_DeckId(deck.getDeckId());
    Set<Long> templateWordIds = DeckWordSelection.toWordIdSet(deckWordMaps);

    List<UserWordCardEntity> userCards =
        userWordCardRepository.findAllByUserDeckSubscription_SubscriptionIdAndStatus(
            subscription.getSubscriptionId(), CardStatus.ACTIVE);
    Map<Long, UserWordCardEntity> userCardMap = DeckWordSelection.toLatestCardByWordId(userCards);

    Set<Long> userWordIds = userCardMap.keySet();
    Set<Long> addWordIds = DeckWordSelection.subtract(templateWordIds, userWordIds);
    Set<Long> removeWordIds = DeckWordSelection.subtract(userWordIds, templateWordIds);

    for (Long wordId : addWordIds) {
      WordEntity word = findWordOrThrow(wordId);
      userWordCardRepository.save(UserWordCardEntity.create(subscription, word, false));
    }

    for (Long wordId : removeWordIds) {
      UserWordCardEntity card = userCardMap.get(wordId);
      if (!card.isCustomAdded()) {
        card.suspend();
      }
    }

    subscription.syncToVersion(deck.getDeckVersion());
    deckTestAttemptResetter.resetByDeckIdAndUserId(deck.getDeckId(), userId);

    return true;
  }

  private WordEntity findWordOrThrow(Long wordId) {
    return wordRepository
        .findById(wordId)
        .orElseThrow(() -> new CustomException(ErrorCode.WORD_NOT_FOUND));
  }
}
