package com.ssafy.ipv6.backend.domain.rank.dto.request;

import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyRegisterRankRequestDto {

  @NotEmpty(message = "직급 목록은 필수입니다.")
  private List<RankDto> ranks;
}
