package com.ssafy.ipv6.backend.domain.company.dto.response;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class EmployeeSummaryDto {

  private final UUID userId;
  private final String name;
  private final String rank;
  private final UserRole role;

  public static EmployeeSummaryDto from(UserEntity user) {
    return EmployeeSummaryDto.builder()
        .userId(user.getUserId())
        .name(user.getName())
        .rank(user.getRank() != null ? user.getRank().getRankName() : null)
        .role(user.getRole())
        .build();
  }
}
