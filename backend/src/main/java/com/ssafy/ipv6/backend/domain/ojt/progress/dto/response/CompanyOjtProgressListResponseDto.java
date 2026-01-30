package com.ssafy.ipv6.backend.domain.ojt.progress.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyOjtProgressListResponseDto {

    List<UserOjtProgressResponseDto> progressList;

    public static CompanyOjtProgressListResponseDto from(List<UserOjtProgressEntity> userOjtProgressEntities) {
        return CompanyOjtProgressListResponseDto.builder()
            .progressList(userOjtProgressEntities.stream()
                .map(UserOjtProgressResponseDto::from)
                .collect(Collectors.toList()))
            .build();
    }
}
