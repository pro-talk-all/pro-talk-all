package com.ssafy.ipv6.backend.common.auth.dto;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class LoginUserDto {

    private UUID userId;
    private UserRole role;
    private UUID companyId;

    public static LoginUserDto from(UserEntity user) {
        return LoginUserDto.builder()
            .userId(user.getUserId())
            .role(user.getRole())
            .companyId(user.getCompany() != null ?
                user.getCompany().getCompanyId() : null)
            .build();
    }
}

