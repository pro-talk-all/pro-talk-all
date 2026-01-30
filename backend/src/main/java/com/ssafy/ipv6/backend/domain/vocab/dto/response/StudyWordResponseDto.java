package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

/**
 * 학습 시 단어장의 단어 DTO
 */
@Getter
@Builder
@AllArgsConstructor
public class StudyWordResponseDto {

    private Long wordId;

    private String wordTerm;

    private String wordDescription;

    private String wordExampleSentence;

    //Entity -> DTO 변환
    public static StudyWordResponseDto fromEntity(WordEntity word) {
        return new StudyWordResponseDto(
            word.getWordId(),
            word.getWordTerm(),
            word.getWordDescription(),
            word.getWordExampleSentence()
        );
    }
}
