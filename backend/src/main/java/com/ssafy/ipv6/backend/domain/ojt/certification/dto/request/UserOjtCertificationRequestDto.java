package com.ssafy.ipv6.backend.domain.ojt.certification.dto.request;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtCertificationRequestDto {

  @NotNull(message = "정책 id 값은 필수입니다.")
  private UUID policyId;

  @NotNull(message = "최종점수는 필수입니다.")
  private Integer finalScore;

  private LocalDateTime issuedAt;
}
