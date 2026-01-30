package com.ssafy.ipv6.backend.domain.ojt.progress.service;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.CompanyOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressResponseDto;

import java.util.List;
import java.util.UUID;

public interface UserOjtProgressService {

    CompanyOjtProgressListResponseDto getCompanyOjtProgressList(LoginUserDto loginUser);
    UserOjtProgressResponseDto getUserOjtProgress(LoginUserDto loginUser, UUID userId);
}
