package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class WordSearchListResponseDto {

    private List<WordSearchResponseDto> words;

    public static WordSearchListResponseDto from(List<WordSearchResponseDto> words) {
        return WordSearchListResponseDto.builder()
            .words(words)
            .build();
    }
}
