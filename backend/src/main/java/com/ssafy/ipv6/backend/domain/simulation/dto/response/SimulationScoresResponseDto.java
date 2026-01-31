package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class SimulationScoresResponseDto {

    private Integer scoreComprehension;
    private Integer scoreAccuracy;
    private Integer scoreEtiquette;
    private Integer scoreExpression;
    private Integer scoreClarity;

}
