package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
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
        d.deckId, d.deckTitle, d.deckType,
        CASE
            WHEN d.deckType = 'OFFICIAL' THEN 'ProTalkAll'
            ELSE c.companyName
        END,
        d.deckReqStudyCount, COALESCE(MAX(t.correctCount), 0), d.wordsCount,
        COALESCE(MAX(t.isPassed), false),
        d.createdDate
    )
    FROM DeckEntity d
        LEFT JOIN TestAttemptEntity t ON t.deck = d AND t.user.userId = :userId
        LEFT JOIN CompanyEntity c ON d.ownerCompanyId = c.companyId
    WHERE d.deckType = 'OFFICIAL' OR (d.deckType = 'SHARED' AND d.ownerCompanyId = :companyId)
    GROUP BY d.deckId, d.deckTitle, d.deckType,d.deckReqStudyCount, d.wordsCount, c.companyName, d.createdDate
           """)
    List<DeckSearchResponseDto> findAccessibleDecksForCompanyUser(
        @Param("userId") UUID userId,
        @Param("companyId") UUID companyId
    );

    //일반회원용 단어장 목록 조회
    @Query("""
    SELECT new com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto(
        d.deckId, d.deckTitle, d.deckType,
        'ProTalkAll', null,
        COALESCE(MAX(t.correctCount), 0), d.wordsCount, COALESCE(MAX(t.isPassed), false), d.createdDate
    )
    FROM DeckEntity d
        LEFT JOIN TestAttemptEntity t ON t.deck = d AND t.user.userId = :userId
    WHERE d.deckType = :deckType
    GROUP BY d.deckId, d.deckTitle, d.deckType, d.wordsCount, d.createdDate
           """)
    List<DeckSearchResponseDto> findOfficialDecksForGeneralUser(
        @Param("userId") UUID userId,
        @Param("deckType") DeckType deckType
    );
}
