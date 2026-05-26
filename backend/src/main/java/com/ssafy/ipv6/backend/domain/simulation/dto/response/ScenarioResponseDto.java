package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioCategory;
import com.ssafy.ipv6.backend.domain.simulation.repository.ScenarioRepository;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ScenarioResponseDto { // 시나리오 d목록 조회 시 사용하는 응답 DTO
  private UUID scenarioId;
  private String title;
  private String description;
  private ScenarioCategory category;
  private int score; // simul_attempts 에서 참조

  // Entity -> DTO
  public static ScenarioResponseDto fromEntity(ScenarioRepository.ScenarioProjection entity) {
    Integer bestScore = entity.getScore();
    return ScenarioResponseDto.builder()
        .scenarioId(entity.getScenario().getScenarioId())
        .title(entity.getScenario().getTitle())
        .description(entity.getScenario().getDescription())
        .category(entity.getScenario().getCategory())
        .score(bestScore != null ? bestScore : 0) // 기록 없으면 0점으로 초기화
        .build();
  }
}
