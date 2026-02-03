package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DeckWordMapRepository extends JpaRepository<DeckWordMapEntity, UUID> {

    //나의 단어장에 추가 시 원본 단어장의 단어들 조회 & 복사용
    List<DeckWordMapEntity> findAllByDeck_DeckId(UUID deckId);

    //PRIVATE 단어장 구독취소로 인한 삭제
    void deleteAllByDeck_DeckId(UUID deckId);

    //관리자 단어장 수정 시 diff 기반 삭제
    void deleteAllByDeck_DeckIdAndWord_WordIdIn(UUID deckId, Iterable<Long> wordIds);
}
