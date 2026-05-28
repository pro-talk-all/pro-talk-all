package com.ssafy.ipv6.backend.common.auth.dto;

import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class IssuedTokenDto {
  private String accessToken;
  private String refreshToken;
  private UserRole role;
}
