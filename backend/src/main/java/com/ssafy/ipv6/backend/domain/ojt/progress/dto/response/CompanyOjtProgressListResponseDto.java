package com.ssafy.ipv6.backend.domain.ojt.progress.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import java.util.List;
import java.util.stream.Collectors;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyOjtProgressListResponseDto {

  List<OjtProgressResponseDto> progressList;

  public static CompanyOjtProgressListResponseDto from(
      List<UserOjtProgressEntity> userOjtProgressEntities) {
    return CompanyOjtProgressListResponseDto.builder()
        .progressList(
            userOjtProgressEntities.stream()
                .map(OjtProgressResponseDto::from)
                .collect(Collectors.toList()))
        .build();
  }
}
