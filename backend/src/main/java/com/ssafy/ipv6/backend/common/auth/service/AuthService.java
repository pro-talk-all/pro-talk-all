package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.dto.Request.LoginRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.Response.LoginResponseDto;

import java.util.UUID;

public interface AuthService {

    LoginResponseDto login(LoginRequestDto request, String ipAddress, String userAgent);
    LoginResponseDto refresh(String refreshToken);

    void signUp(SignUpRequestDto request);
    void logout(String refreshToken);
    void validateCompanyAdmin(LoginUserDto loginUser, UUID companyId);
    void validateSelfOrAdmin(LoginUserDto loginUser, UUID userId);
}
