package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class VocabTestSubmitResponseDto {
    private Integer correctCount;    // 맞춘 개수
    private Integer totalCount;      // 전체 문제 개수
    private List<WrongVocabDto> wrongVocabs; // 틀린 단어 상세 리스트

    @Getter
    @Builder
    public static class WrongVocabDto {
        private String word;
        private String meaning;
    }
}
