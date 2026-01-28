package com.ssafy.ipv6.backend.simulation.service;

import com.ssafy.ipv6.backend.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.simulation.dto.response.ScenarioResponseDto;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

public interface SimulationService {
    // 조건에 맞는 시나리오 조회
    @Transactional(readOnly = true)
    List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto);
}
