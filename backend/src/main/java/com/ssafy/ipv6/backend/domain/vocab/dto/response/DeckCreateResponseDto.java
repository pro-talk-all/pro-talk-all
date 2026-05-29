package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class DeckCreateResponseDto {

  private UUID deckId;

  private String deckTitle;

  private DeckType deckType;

  private int totalWordCount;
}
