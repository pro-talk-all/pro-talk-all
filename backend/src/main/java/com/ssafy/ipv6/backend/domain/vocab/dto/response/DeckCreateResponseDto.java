package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class DeckCreateResponseDto {

    private UUID deckId;

    private String deckTitle;

    private String deckType;

    private int totalWordCount;
}
