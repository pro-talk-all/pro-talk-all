package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import java.util.List;
import java.util.stream.Collectors;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SimulationScoreResponseDto {
  private int completeSimulCount;
  private List<EvaluationScoreDto> evaluationDto;

  // Entity -> DTO
  public static SimulationScoreResponseDto fromEntity(
      List<EvaluationScoreEntity> entityList, int completeSimulCount) {
    return SimulationScoreResponseDto.builder()
        .completeSimulCount(completeSimulCount)
        .evaluationDto(
            entityList.stream()
                .map(
                    entity ->
                        EvaluationScoreDto.builder()
                            .evaluationId(entity.getEvaluationId())
                            .scoreComprehension(entity.getScoreComprehension())
                            .scoreAccuracy(entity.getScoreAccuracy())
                            .scoreEtiquette(entity.getScoreEtiquette())
                            .scoreExpression(entity.getScoreExpression())
                            .scoreClarity(entity.getScoreClarity())
                            .createdAt(entity.getCreatedAt())
                            .build())
                .collect(Collectors.toList()))
        .build();
  }
}
