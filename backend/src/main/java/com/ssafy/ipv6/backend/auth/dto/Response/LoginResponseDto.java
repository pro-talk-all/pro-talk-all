package com.ssafy.ipv6.backend.auth.dto.Response;

import com.ssafy.ipv6.backend.dto.ResponseDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginResponseDto extends ResponseDto {
    private String accessToken;
    private String refreshToken;
}
