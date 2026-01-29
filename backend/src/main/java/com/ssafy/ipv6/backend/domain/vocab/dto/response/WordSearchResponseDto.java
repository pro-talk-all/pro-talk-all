package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class WordSearchResponseDto {

    private Long wordId;

    private String wordTerm;

    private String wordDescription;

    //Entity -> DTO 변환
    public static WordSearchResponseDto fromEntity(WordEntity word) {
        return new WordSearchResponseDto(
            word.getWordId(),
            word.getWordTerm(),
            word.getWordDescription()
        );
    }
}
