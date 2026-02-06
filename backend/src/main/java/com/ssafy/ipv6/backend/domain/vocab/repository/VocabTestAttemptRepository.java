package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface VocabTestAttemptRepository extends JpaRepository<TestAttemptEntity, UUID> {
    List<TestAttemptEntity> findByUser_UserIdOrderByCreatedAtDesc(UUID userId);
    List<TestAttemptEntity> findByDeck_DeckId(UUID deckId);
    List<TestAttemptEntity> findByDeck_DeckIdAndUser_UserId(UUID deckId, UUID userId);
}
