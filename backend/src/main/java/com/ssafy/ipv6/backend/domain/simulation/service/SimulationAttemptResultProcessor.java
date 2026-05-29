package com.ssafy.ipv6.backend.domain.simulation.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.service.UserOjtProgressService;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoresResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.EvaluationScoreRepository;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class SimulationAttemptResultProcessor {

  private final SimulationRepository simulationRepository;
  private final EvaluationScoreRepository evaluationScoreRepository;
  private final LearningStatisticsService learningStatisticsService;
  private final UserOjtProgressService userOjtProgressService;
  private final ObjectMapper objectMapper;

  void process(UUID userId, SimulationAttemptEntity attempt, FeedbackResponseDto aiResponse) {
    attempt.updateAiFeedback(aiResponse.getTotalScore(), serializeFeedback(aiResponse));
    SimulationAttemptEntity savedAttempt = simulationRepository.save(attempt);

    log.debug(
        "Simulation feedback saved: totalComment={}, accuracy={}, clarity={}, comprehension={}, expression={}, etiquette={}",
        aiResponse.getTotalComment(),
        aiResponse.getEvaluation().getScoreAccuracy(),
        aiResponse.getEvaluation().getScoreClarity(),
        aiResponse.getEvaluation().getScoreComprehension(),
        aiResponse.getEvaluation().getScoreExpression(),
        aiResponse.getEvaluation().getScoreEtiquette());

    learningStatisticsService.applySimulationResult(
        userId, SimulationScoresResponseDto.from(aiResponse.getEvaluation()));
    userOjtProgressService.updateProgressAfterSimulation(userId, aiResponse.getTotalScore());
    evaluationScoreRepository.save(
        EvaluationScoreEntity.from(savedAttempt, aiResponse.getEvaluation()));
  }

  private String serializeFeedback(FeedbackResponseDto aiResponse) {
    try {
      return objectMapper.writeValueAsString(aiResponse);
    } catch (JsonProcessingException e) {
      throw new CustomException(ErrorCode.INTERNAL_SERVER_ERROR);
    }
  }
}
