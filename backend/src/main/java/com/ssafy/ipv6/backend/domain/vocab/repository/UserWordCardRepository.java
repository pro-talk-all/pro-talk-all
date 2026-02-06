package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.CardStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

public interface UserWordCardRepository extends JpaRepository<UserWordCardEntity, UUID> {

    //PRIVATE 단어장 구독 취소로 인한 삭제
    void deleteAllByUserDeckSubscription(UserDeckSubscriptionEntity userDeckSubscription);

    //사용자가 구독한 단어장 수정 시 활성화된 단어 목록
    @Query("""
        SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto(
            w.wordId, w.wordTerm, w.wordDescription
        )
        FROM UserWordCardEntity uwc JOIN uwc.word w
            WHERE uwc.userDeckSubscription.subscriptionId = :subscriptionId
                AND uwc.status = 'ACTIVE'
    """)
    List<WordSearchResponseDto> findActiveWordsInDeck(UUID subscriptionId);

    //사용자가 구독한 단어장 수정 시 비활성화 단어 목록
    @Query("""
        SELECT NEW com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto(
            w.wordId, w.wordTerm, w.wordDescription
        )
        FROM WordEntity w
            WHERE w.wordId NOT IN (
                SELECT uwc.word.wordId
                FROM UserWordCardEntity uwc
                    WHERE uwc.userDeckSubscription.subscriptionId = :subscriptionId
                        AND uwc.status = 'ACTIVE')
    """)
    //사용자가 구독한 단어장 수정 시 비활성화된 단어 목록
    List<WordSearchResponseDto> findWordsNotInDeck(UUID subscriptionId);

    //단어 추가 시 구독한 단어장에 단어 카드가 이미 존재하는지 조회
    Optional<UserWordCardEntity> findByUserDeckSubscription_SubscriptionIdAndWord_WordId(
        UUID subscriptionId,
        Long wordId
    );

    //단어 삭제(Soft Delete) 시 구독한 단어장에서 ID 목록에 해당하는 모든 단어 카드 조회
    List<UserWordCardEntity> findAllByUserDeckSubscription_SubscriptionIdAndWord_WordIdIn(
        UUID subscriptionId,
        List<Long> wordIds
    );

    //단어 삭제(Hard delete - PRIVATE 단어장) 시 구독한 단어장에서 단어장에서 여러 단어 카드를 완전히 삭제
    void deleteAllByUserDeckSubscriptionAndWord_WordIdIn(
        UserDeckSubscriptionEntity subscription,
        List<Long> wordIds
    );

    //구독한 단어장의 단어 목록 조회
    @Query("""
        SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordResponseDto(
            w.wordId, w.wordTerm, w.wordDescription, w.wordExampleSentence
        )
        FROM UserWordCardEntity uwc
            JOIN uwc.word w
        WHERE uwc.userDeckSubscription.subscriptionId = :subscriptionId
            AND uwc.status = 'ACTIVE'
        ORDER BY uwc.createdAt
    """)
    List<StudyWordResponseDto> findStudyWordsBySubscription(
        @Param("subscriptionId") UUID subscriptionId
    );

    List<UserWordCardEntity> findAllByUserDeckSubscription_SubscriptionId(UUID userDeckSubscriptionSubscriptionId);

    List<UserWordCardEntity> findAllByUserDeckSubscription_SubscriptionIdAndStatus(
        UUID userDeckSubscriptionSubscriptionId,
        CardStatus status
    );

    @Query("""
    SELECT uwc.word.wordId
    FROM UserWordCardEntity uwc
    WHERE uwc.userDeckSubscription.subscriptionId = :subscriptionId
      AND uwc.status = 'ACTIVE'
    """)
    Set<Long> findActiveWordIdsBySubscription(@Param("subscriptionId") UUID subscriptionId);


}
