package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.auth.dto.IssuedTokenDto;
import com.ssafy.ipv6.backend.common.auth.dto.LoginRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.dto.SignUpRequestDto;
import java.util.UUID;

public interface AuthService {

  IssuedTokenDto login(LoginRequestDto request, String ipAddress, String userAgent);

  IssuedTokenDto refresh(String refreshToken);

  void signUp(SignUpRequestDto request);

  void logout(String refreshToken);

  void validateCompanyAdmin(LoginUserDto loginUser, UUID companyId);

  void validateSelfOrAdmin(LoginUserDto loginUser, UUID userId);
}
