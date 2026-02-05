package com.ssafy.ipv6.backend.domain.ojt.progress.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.CompanyOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.OjtProgressResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressListResponseDto;

import java.util.UUID;

public interface UserOjtProgressService {

    CompanyOjtProgressListResponseDto getCompanyOjtProgressList(LoginUserDto loginUser);
    UserOjtProgressListResponseDto getUserOjtProgressList(LoginUserDto loginUser, UUID userId);
    OjtProgressResponseDto getUserOjtProgress(LoginUserDto loginUser, UUID userId);

    void updateProgressAfterSimulation(UUID userId, Integer score);

    void updateProgressAfterVocabTest(UUID userId, boolean isPassed);
}
