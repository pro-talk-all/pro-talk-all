package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EvaluationScoreDto { // 평가 점수를 담을 DTO
    private UUID evaluationId;
    private Integer scoreComprehension;
    private Integer scoreAccuracy;
    private Integer scoreEtiquette;
    private Integer scoreExpression;
    private Integer scoreClarity;
    private LocalDateTime createdAt;
}
