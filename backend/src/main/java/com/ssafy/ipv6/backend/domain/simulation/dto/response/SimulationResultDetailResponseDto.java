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
public class SimulationResultDetailResponseDto { // 이전 시뮬레이션 기록 상세 조회 DTO
    private UUID simulAttemptId;
    private String description;
    private List<String> requirements;
    private Integer score;

    // 보낸 사람 정보
    private String senderName;
    private String senderEmail;

    // 받는 사람 정보 (이미지 상의 '홍길동')
    private String recipientRole;

    // 메일 헤더 정보
    private String userSubject;
    private String userCc;
    private String userBcc;
    private String attachmentTitle;

    // 메일 본문 (화면 중간 회색 박스)
    private String inputContent;

    // AI 분석 리포트 (필드 타입을 String 리스트로 맞춤)
    private List<String> feedbackReasons;

    public static SimulationResultDetailResponseDto from(SimulationAttemptEntity entity, List<String> feedbackReasons) {
        List<String> requirements = Arrays.stream(entity.getSimulQuestion().split("\n"))
            .filter(s -> !s.isBlank())
            .toList();

        return SimulationResultDetailResponseDto.builder()
            .simulAttemptId(entity.getSimulAttemptId())
            .description(entity.getScenario().getDescription())
            .requirements(requirements)
            .score(entity.getScore())
            .senderName(entity.getUser().getName())
            .senderEmail(entity.getUser().getEmail())
            .recipientRole(entity.getRecipientRole())
            .userSubject(entity.getUserSubject())
            .userCc(entity.getUserCc())
            .userBcc(entity.getUserBcc())
            .attachmentTitle(entity.getAttachmentTitle())
            .inputContent(entity.getInputContent())
            .feedbackReasons(feedbackReasons) // AI 로직 구현 후 추가/수정 필요
            .build();
    }
}
