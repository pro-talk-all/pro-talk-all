package com.ssafy.ipv6.backend.domain.ojt.progress.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.sql.Timestamp;
import java.util.UUID;

/*
 * UserOjtProgressEntity에서 companyId만 제외한 dto
 */
@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtProgressResponseDto {

    private UUID progressId;
    private Integer passDeckCount;
    private Integer simulCount;
    private Integer totalScore;
    private Timestamp completedAt;
    private boolean isActive;
    private UUID userId;
    private UUID policyId;

    public static UserOjtProgressResponseDto from(UserOjtProgressEntity userOjtProgressEntity) {
        return UserOjtProgressResponseDto.builder()
            .progressId(userOjtProgressEntity.getProgressId())
            .passDeckCount(userOjtProgressEntity.getPassDeckCount())
            .simulCount(userOjtProgressEntity.getSimulCount())
            .totalScore(userOjtProgressEntity.getTotalScore())
            .completedAt(userOjtProgressEntity.getCompletedAt())
            .isActive(userOjtProgressEntity.isActive())
            .userId(userOjtProgressEntity.getUserId())
            .policyId(userOjtProgressEntity.getPolicyId())
            .build();
    }

}
