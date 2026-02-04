package com.ssafy.ipv6.backend.domain.statistic.dto.response;

import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import java.util.List;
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
    private Integer streakDays;
    private List<DailyStudyLogResponseDto> studiedLogs;

    public static LearningStatisticsResponseDto from(LearningStatisticsEntity learningStatisticsEntity, Integer streakDays, List<DailyStudyLogResponseDto> studiedLogs) {
        return LearningStatisticsResponseDto.builder()
                .scoreComprehension(learningStatisticsEntity.getScoreComprehension())
                .scoreAccuracy(learningStatisticsEntity.getScoreAccuracy())
                .scoreEtiquette(learningStatisticsEntity.getScoreEtiquette())
                .scoreExpression(learningStatisticsEntity.getScoreExpression())
                .scoreClarity(learningStatisticsEntity.getScoreClarity())
                .totalVocabCount(learningStatisticsEntity.getTotalVocabCount())
                .totalSimulCount(learningStatisticsEntity.getTotalSimulCount())
                .streakDays(streakDays)
                .studiedLogs(studiedLogs)
                .build();
    }

}
