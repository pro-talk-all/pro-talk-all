package com.ssafy.ipv6.backend.domain.ai.service;

import com.ssafy.ipv6.backend.domain.ai.client.GmsClient;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.ai.entity.AiTaskType;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioRequirementEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AiServiceImpl implements AiService {

  private final GmsClient gmsClient;
  private final AiResponseParser aiResponseParser;

  @Override
  public List<String> generateRequirements(
      ScenarioEntity scenario, String cultureFit, ScenarioRequirementEntity req) {
    String prompt = AiPromptFactory.buildRequirementsPrompt(scenario, cultureFit, req);
    String cleanedResponse = gmsClient.callGmsApi(prompt, AiTaskType.GENERATE);
    return aiResponseParser.parseRequirements(cleanedResponse);
  }

  @Override
  @Transactional(readOnly = true)
  public FeedbackResponseDto getFeedback(SimulationAttemptEntity attempt, String cultureFit) {
    String feedbackPrompt = AiPromptFactory.buildFeedbackPrompt(attempt, cultureFit);
    String jsonResponse = gmsClient.callGmsApi(feedbackPrompt, AiTaskType.ANALYZE);
    return aiResponseParser.parseFeedbackResponse(jsonResponse);
  }
}
