package com.ssafy.ipv6.backend.domain.statistic.dto.response;

import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import jakarta.persistence.Column;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class LearningStatisticsResponseDto {

    private Integer scoreComprehension;
    private Integer scoreAccuracy;
    private Integer scoreEtiquette;
    private Integer scoreExpression;
    private Integer scoreClarity;
    private Integer totalVocabCount;
    private Integer totalSimulCount;

    public static LearningStatisticsResponseDto from(LearningStatisticsEntity learningStatisticsEntity) {
        return LearningStatisticsResponseDto.builder()
            .scoreComprehension(learningStatisticsEntity.getScoreComprehension())
            .scoreAccuracy(learningStatisticsEntity.getScoreAccuracy())
            .scoreEtiquette(learningStatisticsEntity.getScoreEtiquette())
            .scoreExpression(learningStatisticsEntity.getScoreExpression())
            .scoreClarity(learningStatisticsEntity.getScoreClarity())
            .totalVocabCount(learningStatisticsEntity.getTotalVocabCount())
            .totalSimulCount(learningStatisticsEntity.getTotalSimulCount())
            .build();
    }

}
