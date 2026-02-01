package com.ssafy.ipv6.backend.domain.statistic.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoresResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;

import java.util.UUID;

public interface LearningStatisticsService {

    LearningStatisticsResponseDto getLearningStatistics(LoginUserDto loginUser, UUID userId);

    void applySimulationResult(UUID userId, SimulationScoresResponseDto response);
    void applyDeckResult(UUID userId, Long vocabId);
}
