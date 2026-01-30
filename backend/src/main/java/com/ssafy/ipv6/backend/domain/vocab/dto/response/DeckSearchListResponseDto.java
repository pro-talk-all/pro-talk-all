package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class DeckSearchListResponseDto {

    private List<DeckSearchResponseDto> decks;

    public static DeckSearchListResponseDto from(List<DeckSearchResponseDto> decks) {
        return DeckSearchListResponseDto.builder()
            .decks(decks)
            .build();
    }
}
