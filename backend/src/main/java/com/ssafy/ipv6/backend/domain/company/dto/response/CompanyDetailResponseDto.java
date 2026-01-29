package com.ssafy.ipv6.backend.domain.company.dto.response;

import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class CompanyDetailResponseDto {

    private String companyName;
    private String cultureFit;
    private List<RankDto> ranks;
    private Integer employeeCount;

    public static CompanyDetailResponseDto from(CompanyEntity company, List<RankEntity> ranks, int employeeCount) {
        return CompanyDetailResponseDto.builder()
            .companyName(company.getCompanyName())
            .cultureFit(company.getCultureFit())
            .ranks(ranks.stream()
                .map(RankDto::from)
                .toList())
            .employeeCount(employeeCount)
            .build();
    }
}
