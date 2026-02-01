package com.ssafy.ipv6.backend.domain.ai.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
public class FeedbackResponseDto {
    @JsonProperty("total_score")
    private int totalScore;

    @JsonProperty("evaluation")
    private EvaluationDetails evaluation; // 점수 세부 항목

    @JsonProperty("total_comment")
    private String totalComment;

    @JsonProperty("improvement_list")
    private List<String> improvementList; // 와이어프레임의 리스트 항목들

    @JsonProperty("reply_content")
    private String replyContent; // AI 답장

    @Getter
    public static class EvaluationDetails {
        @JsonProperty("scoreComprehension")
        private int scoreComprehension;

        @JsonProperty("scoreAccuracy")
        private int scoreAccuracy;

        @JsonProperty("scoreEtiquette")
        private int scoreEtiquette;

        @JsonProperty("scoreExpression")
        private int scoreExpression;

        @JsonProperty("scoreClarity")
        private int scoreClarity;    }
}
