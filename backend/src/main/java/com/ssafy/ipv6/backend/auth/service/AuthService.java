package com.ssafy.ipv6.backend.auth.service;

import com.ssafy.ipv6.backend.auth.dto.Request.LoginRequestDto;
import com.ssafy.ipv6.backend.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.auth.dto.Response.LoginResponseDto;

public interface AuthService {

    LoginResponseDto login(LoginRequestDto request, String ipAddress, String userAgent);
    LoginResponseDto refresh(String refreshToken);

    void signUp(SignUpRequestDto request);
    void logout(String refreshToken);
}
