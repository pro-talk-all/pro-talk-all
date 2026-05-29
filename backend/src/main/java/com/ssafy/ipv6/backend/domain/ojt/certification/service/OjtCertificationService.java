package com.ssafy.ipv6.backend.domain.ojt.certification.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.request.UserOjtCertificationRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.OjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.UserOjtCertificationResponseDto;
import java.util.UUID;

public interface OjtCertificationService {

  UserOjtCertificationResponseDto getUserOjtCertification(LoginUserDto loginUser, UUID userId);

  OjtCertificationResponseDto issueUserOjtCertification(
      UUID userId, UserOjtCertificationRequestDto request, LoginUserDto loginUser);
}
