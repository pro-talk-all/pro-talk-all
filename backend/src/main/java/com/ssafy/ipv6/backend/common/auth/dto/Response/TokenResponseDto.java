package com.ssafy.ipv6.backend.common.auth.dto.Response;

import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TokenResponseDto {
    private String accessToken;
    private UserRole role;
}
