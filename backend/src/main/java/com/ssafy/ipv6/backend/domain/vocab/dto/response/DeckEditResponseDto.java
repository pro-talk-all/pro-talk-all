package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import java.util.List;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class DeckEditResponseDto {

  private String deckTitle;
  private DeckType deckType;
  private Integer deckReqStudyCount;

  private List<WordSearchResponseDto> inDeck;
  private List<WordSearchResponseDto> notInDeck;
}
