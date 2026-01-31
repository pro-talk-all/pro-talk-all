package com.ssafy.ipv6.backend.domain.ojt.progress.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.sql.Timestamp;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/*
 * UserOjtProgressEntity에서 companyId만 제외한 dto
 */
@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtProgressListResponseDto {

    List<OjtProgressResponseDto> userProgresses;

    public static UserOjtProgressListResponseDto from(List<UserOjtProgressEntity> userOjtProgressEntities) {
        return UserOjtProgressListResponseDto.builder()
            .userProgresses(userOjtProgressEntities.stream()
                .map(OjtProgressResponseDto::from)
                .collect(Collectors.toList()))
            .build();
    }

}
