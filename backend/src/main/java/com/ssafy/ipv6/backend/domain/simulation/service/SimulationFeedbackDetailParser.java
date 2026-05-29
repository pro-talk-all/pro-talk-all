package com.ssafy.ipv6.backend.domain.simulation.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.EvaluationScoreDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class SimulationFeedbackDetailParser {

  private final ObjectMapper objectMapper;

  SimulationFeedbackDetail parse(SimulationAttemptEntity entity) {
    if (entity.getAiTotalContent() == null || entity.getAiTotalContent().isBlank()) {
      return SimulationFeedbackDetail.empty();
    }

    try {
      FeedbackResponseDto aiResponse =
          objectMapper.readValue(entity.getAiTotalContent(), FeedbackResponseDto.class);
      return new SimulationFeedbackDetail(
          aiResponse.getImprovementList(), toEvaluationScore(aiResponse.getEvaluation()));
    } catch (JsonProcessingException e) {
      log.warn(
          "Failed to parse AI feedback JSON for simulation attempt {}",
          entity.getSimulAttemptId(),
          e);
      return SimulationFeedbackDetail.empty();
    }
  }

  private EvaluationScoreDto toEvaluationScore(FeedbackResponseDto.EvaluationDetails details) {
    if (details == null) {
      return null;
    }

    return EvaluationScoreDto.builder()
        .scoreComprehension(details.getScoreComprehension())
        .scoreAccuracy(details.getScoreAccuracy())
        .scoreEtiquette(details.getScoreEtiquette())
        .scoreExpression(details.getScoreExpression())
        .scoreClarity(details.getScoreClarity())
        .build();
  }
}

record SimulationFeedbackDetail(List<String> feedbackReasons, EvaluationScoreDto evaluationScore) {
  static SimulationFeedbackDetail empty() {
    return new SimulationFeedbackDetail(List.of(), null);
  }
}
