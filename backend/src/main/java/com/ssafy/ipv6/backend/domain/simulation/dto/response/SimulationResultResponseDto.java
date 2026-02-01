package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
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
public class SimulationResultResponseDto {
    private UUID simulAttemptId;
    private String title;
    private int score;
    private LocalDateTime createdAt;

    public static SimulationResultResponseDto from(SimulationAttemptEntity entity){
        return SimulationResultResponseDto.builder()
            .simulAttemptId(entity.getSimulAttemptId())
            .title(entity.getScenario().getTitle())
            .score(entity.getScore())
            .createdAt(entity.getCreatedAt())
            .build();
    }
}
