package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.auth.dto.IssuedTokenDto;
import com.ssafy.ipv6.backend.common.auth.provider.JwtProvider;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AuthTokenManager {

  private final JwtProvider jwtProvider;
  private final RefreshTokenService refreshTokenService;

  IssuedTokenDto issue(UserEntity user) {
    String userId = String.valueOf(user.getUserId());
    String accessToken = jwtProvider.createAccessToken(userId);
    String refreshToken = jwtProvider.createRefreshToken(userId);

    refreshTokenService.saveRefreshToken(userId, refreshToken);

    return new IssuedTokenDto(accessToken, refreshToken, user.getRole());
  }

  UUID validateRefreshTokenAndGetUserId(String refreshToken) {
    if (refreshToken == null || !jwtProvider.validateToken(refreshToken)) {
      throw new CustomException(ErrorCode.INVALID_TOKEN);
    }

    String userId = jwtProvider.getUserId(refreshToken);
    if (!refreshTokenService.validateRefreshToken(userId, refreshToken)) {
      throw new CustomException(ErrorCode.INVALID_TOKEN);
    }

    return UUID.fromString(userId);
  }

  void deleteIfValid(String refreshToken) {
    if (jwtProvider.validateToken(refreshToken)) {
      String userId = jwtProvider.getUserId(refreshToken);
      refreshTokenService.deleteRefreshToken(userId);
    }
  }
}
