package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import lombok.*;

import java.util.List;

/**
 * 사용자가 구독한 단어장을 수정할 때 단어 목록 조회 (존재 유무에 따라)
 */
@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class DeckEditResponseDto {

    private String deckTitle;
    private DeckType deckType;
    private Integer deckReqStudyCount;

    private List<WordSearchResponseDto> inDeck; //단어장에 이미 존재하는 단어
    private List<WordSearchResponseDto> notInDeck; //단어장에 존재하지 않는 단어

}
