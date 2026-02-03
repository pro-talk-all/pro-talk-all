package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VocabTestRequestDto {
    @NotNull
    private List<AnswerDto> userAnswers; // 선택한 문제-선택지 리스트
    @NotNull
    private Integer correctCount; // 정답개수

    @Getter
    @Builder
    public static class AnswerDto {
        private Long testQuestionId;
        private Integer userAnswer;
    }
}
