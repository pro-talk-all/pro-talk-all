package com.ssafy.ipv6.backend.auth.service;

import com.ssafy.ipv6.backend.auth.dto.Request.LoginRequestDto;
import com.ssafy.ipv6.backend.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.auth.dto.Response.LoginResponseDto;

public interface AuthService {

    LoginResponseDto login(LoginRequestDto request, String ipAddress, String userAgent);

    void signUp(SignUpRequestDto request);

    LoginResponseDto refresh(String refreshToken);

    void logout(String refreshToken);
}
