package com.ssafy.ipv6.backend.simulation.service;

import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import com.ssafy.ipv6.backend.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.simulation.repository.ScenarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SimulationServiceImpl implements SimulationService{

    private final ScenarioRepository scenarioRepository;

    // 조건에 맞는 시나리오 조회
    @Override
    @Transactional(readOnly = true)
    public List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto) {
        // JWT 에서 가져온 userId가 정상적으로 넘어왔는지 확인
        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED_USER); // 401
        }

        // 해당 유저의 최고 점수를 포함한 시나리오 정보 조회
        List<ScenarioRepository.ScenarioProjection> result = scenarioRepository.searchScenarios(userId, dto);

        // 조회된 시나리오가 없는 경우 (JPA 는 null 반환 X)
        if (result.isEmpty()) {
            throw new CustomException(ErrorCode.SCENARIO_NOT_FOUND); // 404
        }

        // DTO 로 변환하여 반환
        return result.stream()
                .map(ScenarioResponseDto::fromEntity)
                .collect(Collectors.toList());
    }
}
