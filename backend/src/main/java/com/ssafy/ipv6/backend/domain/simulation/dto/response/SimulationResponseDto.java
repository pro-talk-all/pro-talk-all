package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SimulationResponseDto { // 시뮬레이션 결과를 담을 DTO (답장, 피드백 등)
    private UUID simulAttemptId;
    private String userSubject; // 제목(메일전용)
    private String senderName;    // 발신자 이름 (유저 이름)
    private String senderEmail;   // 발신자 이메일
    private String recipient; // 수신자 - ex 차장
    private LocalDateTime createdAt; // 생성일
    private String content; // AI 답장 내용
    private String aiFeedback; // 피드백
    private Integer score; // 점수

    public static SimulationResponseDto fromEntity(SimulationAttemptEntity entity) {
        return SimulationResponseDto.builder()
            .simulAttemptId(entity.getSimulAttemptId())
            .userSubject(entity.getUserSubject())
            .senderName(entity.getUser().getName())
            .senderEmail(entity.getUser().getEmail())
            .recipient(entity.getRecipientRole())
            .createdAt(entity.getCreatedAt())
            .content(entity.getAiTotalContent()) // TODO : 파싱한 값에 맞게 수정 필요
            .aiFeedback(entity.getAiTotalContent()) // 동일
            .score(entity.getScore())
            .build();
    }
}
