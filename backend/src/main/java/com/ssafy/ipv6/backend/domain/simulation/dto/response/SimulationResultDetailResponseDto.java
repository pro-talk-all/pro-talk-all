package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SimulationResultDetailResponseDto { // 이전 시뮬레이션 기록 상세 조회 DTO, 사용자가 보낸 메일 화면
    private UUID simulAttemptId;
    private String description;
    private List<String> requirements;
    private Integer score;

    // 보낸 사람 정보
    private String senderName;
    private String senderEmail;

    // 받는 사람 정보
    private String recipientRole;

    // 사용자가 보낸 메일 정보
    private String userSubject;
    private String userRecipients;
    private String userCc;
    private String userBcc;
    private String attachmentTitle;

    // 메일 본문
    private String inputContent;

    // AI 분석 리포트
    private List<String> feedbackReasons;
    private EvaluationScoreDto evaluationScore;

    public static SimulationResultDetailResponseDto from(SimulationAttemptEntity entity, List<String> feedbackReasons, EvaluationScoreDto evaluationScore) {
        List<String> requirements = entity.getSimulQuestion() != null ? 
            Arrays.stream(entity.getSimulQuestion().split("\n"))
                .filter(s -> !s.isBlank())
                .toList() 
            : List.of();

        return SimulationResultDetailResponseDto.builder()
            .simulAttemptId(entity.getSimulAttemptId())
            .description(entity.getScenario().getDescription())
            .requirements(requirements)
            .score(entity.getScore())
            .senderName(entity.getUser().getName())
            .senderEmail(entity.getUser().getEmail())
            .recipientRole(entity.getRecipientRole())
            .userSubject(entity.getUserSubject())
            .userRecipients(entity.getUserRecipients())
            .userCc(entity.getUserCc())
            .userBcc(entity.getUserBcc())
            .attachmentTitle(entity.getAttachmentTitle())
            .inputContent(entity.getInputContent())
            .feedbackReasons(feedbackReasons)
            .evaluationScore(evaluationScore)
            .build();
    }
}
