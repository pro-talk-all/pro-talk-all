package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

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

    public static ScenarioDetailResponseDto fromEntity(ScenarioEntity entity){
        List<String> instructionList = List.of();

        if (entity.getInstruction() != null && !entity.getInstruction().isBlank()) {
            String rawData = entity.getInstruction().trim();

            // 1. 만약 문자열이 {" 로 시작하고 "} 로 끝난다면 해당 기호들을 제거 (JSON 흔적 지우기)
            if (rawData.startsWith("{\"") && rawData.endsWith("\"}")) {
                rawData = rawData.substring(2, rawData.length() - 2);
            }

            // 2. 줄바꿈으로 쪼개고 각 문장의 앞뒤 공백 및 이스케이프된 \n 문자 처리
            instructionList = Arrays.stream(rawData.split("\\\\n|\\n")) // \\n(문자)과 \n(개행) 모두 대응
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
        }

        String attachmentTitle = null;
        if (entity.getRequirements() != null && !entity.getRequirements().isEmpty()) {
            // 첫 번째 요구사항의 attachmentTitle을 가져옵니다
             attachmentTitle = entity.getRequirements().get(0).getAttachmentTitle();
        }

        return ScenarioDetailResponseDto.builder()
            .scenarioId(entity.getScenarioId())
            .title(entity.getTitle())
            .description(entity.getDescription())
            .instruction(instructionList)
            .attachmentTitle(attachmentTitle)
            .build();
    }

}
