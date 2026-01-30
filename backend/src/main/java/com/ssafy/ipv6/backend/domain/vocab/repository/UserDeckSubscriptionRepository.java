package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserDeckSubscriptionRepository extends JpaRepository<UserDeckSubscriptionEntity, UUID> {

    //내 단어장에 이미 있는지 확인
    boolean existsByUser_UserIdAndDeck_DeckId(UUID userId, UUID deckId);
}
