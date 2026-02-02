package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface WordRepository extends JpaRepository<WordEntity, Long> {

    List<WordEntity> findByWordTermContaining(String wordTerm);

    //단어장의 단어 목록 조회
    @Query("""
    SELECT w
    FROM UserWordCardEntity uwc
        JOIN uwc.word w
        JOIN uwc.userDeckSubscription uds
    WHERE uds.user.userId = :userId
    AND uds.deck.deckId = :deckId
    AND uds.isActive = true
    AND uwc.status = 'ACTIVE'
    ORDER BY uwc.createdAt
""")
    List<WordEntity> findStudyWords(@Param("userId")UUID userId, @Param("deckId") UUID deckId);
}
