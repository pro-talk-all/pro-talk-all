package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import java.util.List;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class DeckUpdateRequestDto {

  private String deckTitle;
  private List<Long> wordIds;
}
