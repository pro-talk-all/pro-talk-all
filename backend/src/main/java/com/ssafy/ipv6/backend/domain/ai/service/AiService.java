package com.ssafy.ipv6.backend.domain.ai.service;

import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;

import java.util.List;

public interface AiService {
    // 요구조건 생성
    List<String> generateRequirements(ScenarioEntity scenario, String cultureFit);
}
