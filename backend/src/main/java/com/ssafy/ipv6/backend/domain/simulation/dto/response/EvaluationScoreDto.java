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
    private Integer comprehension;
    private Integer accuracy;
    private Integer publicManner;
    private Integer expression;
    private Integer clarity;
    private LocalDateTime createdAt;
}
