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

import java.time.LocalDate;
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

        // 정책 활성화 여부 동적 결정 로직 제거 (프런트엔드에서 처리하도록 위임)

        return CompanyOjtPolicyListResponseDto.from(companyId, policyEntities);
    }

    @Override
    public CompanyOjtPolicyEntity getCompanyOjtPolicyById(String policyId, LoginUserDto loginUser) {
        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        UUID policyUuid = UUID.fromString(policyId);
        CompanyOjtPolicyEntity policy = companyOjtPolicyRepository.findById(policyUuid)
                .orElseThrow(() -> new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND));

        if (!policy.getCompanyId().equals(companyId)) {
            throw new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND);
        }

        return policy;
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

        // 새 정책 저장 (활성 상태는 getCompanyOjtPolicies에서 동적으로 결정됨)
        CompanyOjtPolicyEntity newPolicy = CompanyOjtPolicyEntity.fromCompanyOjtPolicyEntity(request, companyId);
        companyOjtPolicyRepository.save(newPolicy);
    }
}
