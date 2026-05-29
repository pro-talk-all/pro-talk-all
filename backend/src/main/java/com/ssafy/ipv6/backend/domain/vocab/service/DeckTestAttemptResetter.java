package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestAttemptRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestUserAnswerRepository;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DeckTestAttemptResetter {

  private final VocabTestAttemptRepository vocabTestAttemptRepository;
  private final VocabTestUserAnswerRepository vocabTestUserAnswerRepository;

  void resetByDeckId(UUID deckId) {
    reset(vocabTestAttemptRepository.findByDeck_DeckId(deckId));
  }

  void resetByDeckIdAndUserId(UUID deckId, UUID userId) {
    reset(vocabTestAttemptRepository.findByDeck_DeckIdAndUser_UserId(deckId, userId));
  }

  private void reset(List<TestAttemptEntity> attempts) {
    if (attempts.isEmpty()) {
      return;
    }

    List<UUID> attemptIds = attempts.stream().map(TestAttemptEntity::getTestAttemptId).toList();
    vocabTestUserAnswerRepository.deleteByTestAttempt_TestAttemptIdIn(attemptIds);
    vocabTestAttemptRepository.deleteAll(attempts);
  }
}
