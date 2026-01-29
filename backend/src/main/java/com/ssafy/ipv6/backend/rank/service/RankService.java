package com.ssafy.ipv6.backend.rank.service;

import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.rank.dto.request.CompanyRegistRankRequestDto;
import com.ssafy.ipv6.backend.rank.dto.response.CompanyRankListResponseDto;

import java.util.UUID;

public interface RankService {

    void registRank(CompanyRegistRankRequestDto request, LoginUserDto loginUser, UUID companyId);
    CompanyRankListResponseDto getRanks(LoginUserDto loginUser, UUID companyId);
}
