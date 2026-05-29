package com.ssafy.ipv6.backend.domain.ojt.progress.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import java.util.List;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

/*
 * UserOjtProgressEntity에서 companyId만 제외한 dto
 */
@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtProgressListResponseDto {

  List<OjtProgressResponseDto> progressList;

  public static UserOjtProgressListResponseDto from(
      List<UserOjtProgressEntity> userOjtProgressEntities) {
    return UserOjtProgressListResponseDto.builder()
        .progressList(userOjtProgressEntities.stream().map(OjtProgressResponseDto::from).toList())
        .build();
  }
}
