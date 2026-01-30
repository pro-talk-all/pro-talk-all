package com.ssafy.ipv6.backend.domain.company.dto.response;

import com.ssafy.ipv6.backend.domain.user.dto.response.UserInfoResponseDto;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.stream.Collectors;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class EmployeeListResponseDto {

    List<UserInfoResponseDto> employees;

    public static EmployeeListResponseDto from(List<UserEntity> userEntities) {
        return EmployeeListResponseDto.builder()
            .employees(userEntities.stream()
                .map(UserInfoResponseDto::from)
                .collect(Collectors.toList()))
            .build();
    }

}
