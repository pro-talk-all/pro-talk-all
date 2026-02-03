package com.ssafy.ipv6.backend.domain.ojt.policy.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.request.CompanyOjtPolicyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.response.CompanyOjtPolicyListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class CompanyOjtPolicyServiceImpl implements CompanyOjtPolicyService {

    private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
    private final AuthService authService;

    @Override
    public CompanyOjtPolicyListResponseDto getCompanyOjtPolicies(LoginUserDto loginUser) {

        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        List<CompanyOjtPolicyEntity> policyEntities = companyOjtPolicyRepository.findByCompanyId(companyId);

        return CompanyOjtPolicyListResponseDto.from(companyId, policyEntities);
    }

    @Override
    @Transactional
    public void registCompanyOjtPolicy(CompanyOjtPolicyRegistRequestDto request, LoginUserDto loginUser) {

        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        // 같은 버전의 정책이 있는지 확인
        if (companyOjtPolicyRepository.findByVersionAndCompanyId(request.getVersion(), companyId) != null) {
            throw new CustomException(ErrorCode.DUPLICATE_OJT_POLICY_VERSION);
        }

        // 기존 정책들 비활성화
        List<CompanyOjtPolicyEntity> existingPolicies = companyOjtPolicyRepository.findByCompanyId(companyId);
        for (CompanyOjtPolicyEntity policy : existingPolicies) {
            policy.deactivate();
        }
        companyOjtPolicyRepository.saveAll(existingPolicies);

        // 새 정책 저장 및 활성화
        CompanyOjtPolicyEntity newPolicy = CompanyOjtPolicyEntity.fromCompanyOjtPolicyEntity(request, companyId);
        newPolicy.activate();
        companyOjtPolicyRepository.save(newPolicy);
    }
}
