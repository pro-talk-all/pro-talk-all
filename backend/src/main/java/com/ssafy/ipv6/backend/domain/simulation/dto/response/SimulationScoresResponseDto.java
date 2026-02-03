package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class SimulationScoresResponseDto {

    private int scoreComprehension;
    private int scoreAccuracy;
    private int scoreEtiquette;
    private int scoreExpression;
    private int scoreClarity;

    public static SimulationScoresResponseDto from(FeedbackResponseDto.EvaluationDetails evaluation){
        return SimulationScoresResponseDto.builder()
            .scoreComprehension(evaluation.getScoreComprehension())
            .scoreAccuracy(evaluation.getScoreAccuracy())
            .scoreEtiquette(evaluation.getScoreEtiquette())
            .scoreExpression(evaluation.getScoreExpression())
            .scoreClarity(evaluation.getScoreClarity())
            .build();
    }
}
