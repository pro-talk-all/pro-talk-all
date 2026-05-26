package com.ssafy.ipv6.backend.domain.simulation.service;

import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoreResponseDto;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import java.util.List;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;

public interface SimulationService {
  // 조건에 맞는 시나리오 조회
  @Transactional(readOnly = true)
  List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto);

  // 특정 시나리오 상세 조회
  ScenarioDetailResponseDto getScenarioDetail(UUID scenarioId, UUID userId);

  // 시뮬레이션 데이터 저장
  @Transactional
  SimulationResponseDto submitSimulationAttemptWithAi(SimulationRequestDto dto, UserEntity user);

  // 특정 회원의 시뮬레이션 기록 리스트를 반환
  @Transactional
  List<SimulationResultResponseDto> getSimulationHistoryByUserId(
      UUID targetUserId, UUID currentUserId);

  // 시뮬레이션 결과 상세 조회
  @Transactional(readOnly = true)
  SimulationResultDetailResponseDto getSimulationDetail(UUID simulAttemptId, UUID userId);

  // 시뮬레이션 평가 점수 조회
  @Transactional
  SimulationScoreResponseDto getSimulationScores(UUID targetUserId, UUID currentUserId);
}
