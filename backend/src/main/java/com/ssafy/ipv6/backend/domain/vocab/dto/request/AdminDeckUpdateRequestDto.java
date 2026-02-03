package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
public class AdminDeckUpdateRequestDto {

    private String deckTitle;
    private Integer deckReqStudyCount;
    private List<Long> wordIds; //최종 inDeck의 단어 목록

}
