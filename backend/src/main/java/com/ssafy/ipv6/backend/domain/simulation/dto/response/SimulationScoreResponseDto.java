package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;

@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SimulationScoreResponseDto {
    private int completeSimulCount;
    private List<EvaluationScoreDto> evaluationDto;

    // Entity -> DTO
    public static SimulationScoreResponseDto fromEntity(List<EvaluationScoreEntity> entityList, int completeSimulCount){
        return SimulationScoreResponseDto.builder()
            .completeSimulCount(completeSimulCount)
            .evaluationDto(entityList.stream()
                .map(entity -> EvaluationScoreDto.builder()
                    .evaluationId(entity.getEvaluationId())
                    .comprehension(entity.getComprehension())
                    .accuracy(entity.getAccuracy())
                    .publicManner(entity.getPublicManner())
                    .expression(entity.getExpression())
                    .clarity(entity.getClarity())
                    .createdAt(entity.getCreatedAt())
                    .build())
                .collect(Collectors.toList())
            ).build();
    }
}
