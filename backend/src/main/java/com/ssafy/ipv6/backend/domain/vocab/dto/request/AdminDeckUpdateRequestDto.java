package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import java.util.List;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class AdminDeckUpdateRequestDto {

  private String deckTitle;
  private Integer deckReqStudyCount;
  private List<Long> wordIds; // 최종 inDeck의 단어 목록
}
