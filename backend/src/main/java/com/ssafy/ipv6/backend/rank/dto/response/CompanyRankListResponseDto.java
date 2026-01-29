package com.ssafy.ipv6.backend.rank.dto.response;

import com.ssafy.ipv6.backend.rank.dto.RankDto;
import com.ssafy.ipv6.backend.rank.entity.RankEntity;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class CompanyRankListResponseDto {

    private List<RankDto> ranks;

    public static CompanyRankListResponseDto of(List<RankEntity> rankEntities) {
        List<RankDto> ranks = rankEntities.stream()
            .map(RankDto::from)
            .toList();

        return CompanyRankListResponseDto.builder()
            .ranks(ranks)
            .build();
    }
}
