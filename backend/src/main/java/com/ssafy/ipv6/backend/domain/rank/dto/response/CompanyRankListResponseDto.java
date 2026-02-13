package com.ssafy.ipv6.backend.domain.rank.dto.response;

import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CompanyRankListResponseDto {

  private List<RankDto> ranks;

  public static CompanyRankListResponseDto of(List<RankEntity> rankEntities) {
    List<RankDto> ranks = rankEntities.stream().map(RankDto::from).toList();

    return CompanyRankListResponseDto.builder().ranks(ranks).build();
  }
}
