package com.ssafy.ipv6.backend.domain.simulation.dto.response;

import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SimulationResponseDto { // 시뮬레이션 결과를 담을 DTO (답장, 피드백 등)
    private UUID simulAttemptId;
    private String userSubject; // 제목(메일전용)
    private String senderName;    // 발신자 이름 - 차장
    private String recipient; // 수신자 - (유저 이름)
    private String recipientEmail;   // 수신자 이메일
    private LocalDateTime createdAt; // 생성일
    private String content; // AI 답장 내용
    private List<String> improvementList; // 개선사항
    private Integer score; // 점수
    private String userCc; // 참조
    private String userBcc; // 숨은 참조
    private String attachmentTitle; // 첨부파일

    public static SimulationResponseDto fromEntity(SimulationAttemptEntity entity, String reply, List<String> improvementList) {
        return SimulationResponseDto.builder()
            .simulAttemptId(entity.getSimulAttemptId())
            .userSubject(entity.getUserSubject())
            .senderName(entity.getRecipientRole())
            .recipientEmail(entity.getUser().getEmail())
            .recipient(entity.getUser().getName())
            .createdAt(entity.getCreatedAt())
            .content(reply)
            .score(entity.getScore())
            .userCc(entity.getUserCc())
            .userBcc(entity.getUserBcc())
            .attachmentTitle(entity.getAttachmentTitle())
            .improvementList(improvementList)
            .build();
    }
}
