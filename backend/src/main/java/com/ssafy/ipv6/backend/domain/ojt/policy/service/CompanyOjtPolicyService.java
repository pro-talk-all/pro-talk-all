package com.ssafy.ipv6.backend.domain.ojt.policy.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.request.CompanyOjtPolicyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.response.CompanyOjtPolicyListResponseDto;

import java.util.UUID;

public interface CompanyOjtPolicyService {

    CompanyOjtPolicyListResponseDto getCompanyOjtPolicies(LoginUserDto loginUser);

    void registCompanyOjtPolicy(CompanyOjtPolicyRegistRequestDto request, LoginUserDto loginUser);

}
