package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ScenarioDetailResponseDto { // 상세 조회 응답 시 사용할 DTO
  private UUID scenarioId;
  private String title;
  private String description;
  private List<String> instruction; // 요구사항을 List 형식으로, 요청 시 ai로 생성
  private String attachmentTitle;

  public static ScenarioDetailResponseDto fromEntity(ScenarioEntity entity) {
    return ScenarioDetailResponseDto.builder()
        .scenarioId(entity.getScenarioId())
        .title(entity.getTitle())
        .description(entity.getDescription())
        .instruction(parseInstruction(entity.getInstruction()))
        .attachmentTitle(findFirstAttachmentTitle(entity))
        .build();
  }

  private static List<String> parseInstruction(String instruction) {
    if (instruction == null || instruction.isBlank()) {
      return List.of();
    }

    String rawData = stripJsonWrapper(instruction.trim());
    return Arrays.stream(rawData.split("\\\\n|\\n"))
        .map(String::trim)
        .filter(line -> !line.isEmpty())
        .toList();
  }

  private static String stripJsonWrapper(String rawData) {
    if (rawData.startsWith("{\"") && rawData.endsWith("\"}")) {
      return rawData.substring(2, rawData.length() - 2);
    }

    return rawData;
  }

  private static String findFirstAttachmentTitle(ScenarioEntity entity) {
    var requirements = entity.getRequirements();
    if (requirements == null || requirements.isEmpty()) {
      return null;
    }

    return requirements.getFirst().getAttachmentTitle();
  }
}
