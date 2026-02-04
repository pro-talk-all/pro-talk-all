package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DeckRepository extends JpaRepository<DeckEntity, UUID> {

    //기업회원용 단어장 목록 조회
    @Query("""
    SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto(
        null, d.deckId, d.deckTitle, d.deckType,
        CASE
            WHEN d.deckType = 'OFFICIAL' THEN 'ProTalkAll'
            ELSE c.companyName
        END,
        d.deckReqStudyCount, COALESCE(MAX(t.correctCount), 0),
        d.wordsCount, null, null, d.createdAt, null, null
    )
    FROM DeckEntity d
        LEFT JOIN TestAttemptEntity t ON t.deck = d AND t.user.userId = :userId
        LEFT JOIN CompanyEntity c ON d.ownerCompanyId = c.companyId
    WHERE d.deckType = 'OFFICIAL'
        OR (d.deckType = 'SHARED' AND d.ownerCompanyId = :companyId)
        OR (d.deckType = 'PRIVATE' AND d.ownerUserId = :userId)
    GROUP BY d.deckId, d.deckTitle, d.deckType,d.deckReqStudyCount, d.wordsCount, c.companyName, d.createdAt
    """)
    List<DeckSearchResponseDto> findAccessibleDecksForCompanyUser(
        @Param("userId") UUID userId,
        @Param("companyId") UUID companyId
    );

    //일반회원용 단어장 목록 조회
    @Query("""
    SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto(
        null, d.deckId, d.deckTitle, d.deckType,
            CASE
                WHEN d.deckType = 'PRIVATE' THEN '나의 단어장'
                ELSE 'ProTalkAll'
            END,
            null,
        COALESCE(MAX(t.correctCount), 0), d.wordsCount, null, null, d.createdAt, null, null
    )
    FROM DeckEntity d
        LEFT JOIN TestAttemptEntity t ON t.deck = d AND t.user.userId = :userId
    WHERE d.deckType = 'OFFICIAL'
        OR (d.deckType = 'PRIVATE' AND d.ownerUserId = :userId)
    GROUP BY d.deckId, d.deckTitle, d.deckType, d.wordsCount, d.createdAt
    """)
    List<DeckSearchResponseDto> findAccessibleDecksForGeneralUser(
        @Param("userId") UUID userId
    );

    //사용자가 구독한 단어장들 목록 조회
    @Query("""
    SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto(
        uds.subscriptionId, d.deckId, d.deckTitle, d.deckType,
            CASE
                WHEN d.deckType = 'PRIVATE' THEN '나의 단어장'
                WHEN d.deckType = 'OFFICIAL' THEN 'ProTalkAll'
                ELSE c.companyName
            END,
            d.deckReqStudyCount, COALESCE(MAX(t.correctCount), 0),
            d.wordsCount,
            (SELECT CAST(COUNT(uwc) AS int) FROM UserWordCardEntity uwc WHERE uwc.userDeckSubscription = uds AND uwc.status = 'ACTIVE'),
            null, d.createdAt, uds.templateVersion,
            CASE
                WHEN d.deckVersion > uds.templateVersion THEN true
                ELSE false
            END
    )
    FROM UserDeckSubscriptionEntity uds
        JOIN uds.deck d
        LEFT JOIN TestAttemptEntity t ON t.deck = d AND t.user.userId = :userId
        LEFT JOIN CompanyEntity c ON d.ownerCompanyId = c.companyId
    WHERE uds.user.userId = :userId
        AND uds.isActive = true
    GROUP BY uds.subscriptionId, d.deckId, d.deckTitle, d.deckType,
        d.deckReqStudyCount, d.wordsCount, c.companyName, d.createdAt,
        uds.templateVersion, d.deckVersion
    """)
    List<DeckSearchResponseDto> findSubscribedDecks(
        @Param("userId") UUID userId
    );

    //서비스 관리자 단어장 목록 조회
    @Query("""
    SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto(
        null, d.deckId, d.deckTitle, d.deckType,
        'ProTalkAll',
        null, 0,
        d.wordsCount,
        null,
        null, d.createdAt, null, null
    )
    FROM DeckEntity d
    WHERE d.deckType = 'OFFICIAL'
    """)
    List<DeckSearchResponseDto> findOfficialDecksByServiceAdmin();

    //기업 관리자 단어장 목록 조회
    @Query("""
    SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto(
        null, d.deckId, d.deckTitle, d.deckType,
        c.companyName,
        d.deckReqStudyCount, 0,
        d.wordsCount,
        null,
        null, d.createdAt, null, null
    )
    FROM DeckEntity d
        JOIN CompanyEntity c ON d.ownerCompanyId = c.companyId
    WHERE d.deckType = 'SHARED'
      AND d.ownerCompanyId = :companyId
    """)
    List<DeckSearchResponseDto> findSharedDecksByCompany(UUID companyId);
}
