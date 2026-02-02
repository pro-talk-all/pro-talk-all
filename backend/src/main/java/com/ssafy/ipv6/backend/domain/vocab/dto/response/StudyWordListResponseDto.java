package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.UUID;

/**
 * 학습 시 해당 단어장의 단어 리스트 DTO
 */
@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class StudyWordListResponseDto {

    private List<StudyWordResponseDto> words;

    public static StudyWordListResponseDto of(List<StudyWordResponseDto> words) {
        return StudyWordListResponseDto.builder()
            .words(words)
            .build();
    }

}
