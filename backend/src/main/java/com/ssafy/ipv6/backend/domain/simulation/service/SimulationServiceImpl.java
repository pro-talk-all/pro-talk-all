package com.ssafy.ipv6.backend.domain.simulation.service;

import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.ai.service.AiService;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoreResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SimulationServiceImpl implements SimulationService {

  private final SimulationReader simulationReader;
  private final AiService aiService;
  private final SimulationAttemptResultProcessor simulationAttemptResultProcessor;

  // 조건에 맞는 시나리오 조회
  @Override
  @Transactional(readOnly = true)
  public List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto) {
    return simulationReader.getScenarios(userId, dto);
  }

  // 특정 시나리오 상세 조회 -> 시뮬레이션 시도 화면에 함께 제공
  @Override
  public ScenarioDetailResponseDto getScenarioDetail(UUID scenarioId, UUID userId) {
    return simulationReader.getScenarioDetail(scenarioId, userId);
  }

  // 입력값을 받아 AI 총평을 포함하여 DB에 등록
  @Override
  @Transactional
  public SimulationResponseDto submitSimulationAttemptWithAi(
      SimulationRequestDto dto, UserEntity user) {
    // 존재하는 시나리오인지 확인, 404
    ScenarioEntity scenario = simulationReader.getScenarioOrThrow(dto.getScenarioId());

    // entity 생성 (score, totalContent 값 없음) 및 AI 호출
    SimulationAttemptEntity attempt = SimulationAttemptEntity.of(dto, user, scenario);

    // 컬처핏 결정 로직 (Service Layer에서 처리)
    String cultureFit =
        (user.getCompany() != null
                && user.getCompany().getCultureFit() != null
                && !user.getCompany().getCultureFit().isBlank())
            ? user.getCompany().getCultureFit()
            : "부서 간의 협력과 긍정적인 파트너십을 강조하는 문구를 포함하세요.";

    FeedbackResponseDto aiResponse = aiService.getFeedback(attempt, cultureFit);

    // 결과를 DB에 반영
    simulationAttemptResultProcessor.process(user.getUserId(), attempt, aiResponse);

    // 응답 DTO 로 변환하여 반환
    return SimulationResponseDto.fromEntity(
        attempt, aiResponse.getReplyContent(), aiResponse.getImprovementList());
  }

  // 특정 회원의 시뮬레이션 기록 리스트를 반환
  // 관리자의 경우 모든 회원의 리스트 조회 가능
  @Transactional(readOnly = true)
  @Override
  public List<SimulationResultResponseDto> getSimulationHistoryByUserId(
      UUID targetUserId, UUID currentUserId) {
    return simulationReader.getSimulationHistoryByUserId(targetUserId, currentUserId);
  }

  // 시뮬레이션 결과 상세 조회 -> Statistic 도메인에 같은 기능 있음
  @Override
  @Transactional(readOnly = true) // 데이터를 건드리지 않음
  public SimulationResultDetailResponseDto getSimulationDetail(UUID simulAttemptId, UUID userId) {
    return simulationReader.getSimulationDetail(simulAttemptId, userId);
  }

  // 시뮬레이션 평가 점수 조회
  @Transactional(readOnly = true)
  @Override
  public SimulationScoreResponseDto getSimulationScores(UUID targetUserId, UUID currentUserId) {
    return simulationReader.getSimulationScores(targetUserId, currentUserId);
  }
}
