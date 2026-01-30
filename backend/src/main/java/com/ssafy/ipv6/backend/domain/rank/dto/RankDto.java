package com.ssafy.ipv6.backend.domain.rank.dto;

import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RankDto {

    private String rankName;
    private int level;

    public static RankDto from(RankEntity rank) {
        if (rank == null) return null;
        return RankDto.builder()
            .rankName(rank.getRankName())
            .level(rank.getLevel())
            .build();
    }
}
