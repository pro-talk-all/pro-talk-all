package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ScenarioDetailResponseDto { // 상세 조회 응답 시 사용할 DTO
    private UUID scenarioId;
    private String title;
    private String description;
    private List<String> requirements; // 요구사항을 List 형식으로, 요청 시 ai로 생성
}
