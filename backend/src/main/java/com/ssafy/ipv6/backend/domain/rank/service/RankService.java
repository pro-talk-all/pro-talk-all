package com.ssafy.ipv6.backend.domain.rank.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.rank.dto.request.CompanyRegistRankRequestDto;
import com.ssafy.ipv6.backend.domain.rank.dto.response.CompanyRankListResponseDto;

import java.util.UUID;

public interface RankService {

    void registRank(CompanyRegistRankRequestDto request, LoginUserDto loginUser, UUID companyId);
    CompanyRankListResponseDto getRanks(LoginUserDto loginUser, UUID companyId);
}
