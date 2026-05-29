package com.ssafy.ipv6.backend.domain.simulation.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoreResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.EvaluationScoreRepository;
import com.ssafy.ipv6.backend.domain.simulation.repository.ScenarioRepository;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SimulationReader {

  private final ScenarioRepository scenarioRepository;
  private final SimulationRepository simulationRepository;
  private final EvaluationScoreRepository evaluationScoreRepository;
  private final SimulationAccessValidator simulationAccessValidator;
  private final SimulationFeedbackDetailParser simulationFeedbackDetailParser;

  List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto) {
    simulationAccessValidator.validateAndGetUser(userId);
    List<ScenarioRepository.ScenarioProjection> result =
        scenarioRepository.searchScenarios(userId, dto);

    if (result.isEmpty()) {
      throw new CustomException(ErrorCode.SCENARIO_NOT_FOUND);
    }

    return result.stream().map(ScenarioResponseDto::fromEntity).toList();
  }

  ScenarioDetailResponseDto getScenarioDetail(UUID scenarioId, UUID userId) {
    simulationAccessValidator.validateAndGetUser(userId);
    return ScenarioDetailResponseDto.fromEntity(getScenarioOrThrow(scenarioId));
  }

  List<SimulationResultResponseDto> getSimulationHistoryByUserId(
      UUID targetUserId, UUID currentUserId) {
    simulationAccessValidator.validateReadableTarget(targetUserId, currentUserId);

    return simulationRepository.findByUser_UserIdOrderByCreatedAtDesc(targetUserId).stream()
        .map(SimulationResultResponseDto::from)
        .toList();
  }

  SimulationResultDetailResponseDto getSimulationDetail(UUID simulAttemptId, UUID userId) {
    SimulationAttemptEntity entity =
        simulationRepository
            .findById(simulAttemptId)
            .orElseThrow(() -> new CustomException(ErrorCode.HISTORY_NOT_FOUND));

    UserEntity currentUser = simulationAccessValidator.validateAndGetUser(userId);
    simulationAccessValidator.validateReadableTarget(currentUser, entity.getUser().getUserId());

    SimulationFeedbackDetail feedbackDetail = simulationFeedbackDetailParser.parse(entity);
    return SimulationResultDetailResponseDto.from(
        entity, feedbackDetail.feedbackReasons(), feedbackDetail.evaluationScore());
  }

  SimulationScoreResponseDto getSimulationScores(UUID targetUserId, UUID currentUserId) {
    simulationAccessValidator.validateReadableTarget(targetUserId, currentUserId);

    List<EvaluationScoreEntity> entities =
        evaluationScoreRepository.findAllBySimulationAttempt_User_UserId(targetUserId);
    return SimulationScoreResponseDto.fromEntity(entities, entities.size());
  }

  ScenarioEntity getScenarioOrThrow(UUID scenarioId) {
    return scenarioRepository
        .findById(scenarioId)
        .orElseThrow(() -> new CustomException(ErrorCode.SCENARIO_NOT_FOUND));
  }
}
