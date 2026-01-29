package com.ssafy.ipv6.backend.domain.simulation.service;

import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResponseDto;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

public interface SimulationService {
    // 조건에 맞는 시나리오 조회
    @Transactional(readOnly = true)
    List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto);

    // 시뮬레이션 데이터 저장
    @Transactional
    SimulationResponseDto submitSimulationAttemptWithAi(SimulationRequestDto dto, UUID user);
}
