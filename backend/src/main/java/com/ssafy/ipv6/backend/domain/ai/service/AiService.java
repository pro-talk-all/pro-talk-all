package com.ssafy.ipv6.backend.domain.ai.service;

import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioRequirementEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;

import java.util.List;

public interface AiService {
    // 요구조건 생성
    List<String> generateRequirements(ScenarioEntity scenario, String cultureFit, ScenarioRequirementEntity req);

    // 피드백 생성
    FeedbackResponseDto getFeedback(SimulationAttemptEntity attempt, String cultureFit);
}
