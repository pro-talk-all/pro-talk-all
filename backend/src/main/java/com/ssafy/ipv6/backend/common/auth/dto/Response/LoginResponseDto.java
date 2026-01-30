package com.ssafy.ipv6.backend.common.auth.dto.Response;

import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginResponseDto extends ResponseDto {
    private String accessToken;
    private String refreshToken;
    private UserRole role;
}
