package com.ssafy.ipv6.backend.domain.rank.dto.request;

import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import jakarta.validation.constraints.NotEmpty;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyRegistRankRequestDto {

    @NotEmpty(message = "직급 목록은 필수입니다.")
    private List<RankDto> ranks;

}
