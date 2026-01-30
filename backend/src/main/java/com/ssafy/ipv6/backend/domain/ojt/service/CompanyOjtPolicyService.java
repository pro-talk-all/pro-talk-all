package com.ssafy.ipv6.backend.domain.ojt.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.ojt.dto.request.CompanyOjtPolicyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.dto.response.CompanyOjtPolicyListResponseDto;

import java.util.UUID;

public interface CompanyOjtPolicyService {

    CompanyOjtPolicyListResponseDto getCompanyOjtPolicies(LoginUserDto loginUser);

    void registCompanyOjtPolicy(CompanyOjtPolicyRegistRequestDto request, LoginUserDto loginUser);

}
