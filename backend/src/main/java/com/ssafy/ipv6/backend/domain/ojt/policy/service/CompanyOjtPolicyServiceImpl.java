package com.ssafy.ipv6.backend.domain.ojt.policy.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.request.CompanyOjtPolicyRegisterRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.response.CompanyOjtPolicyListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CompanyOjtPolicyServiceImpl implements CompanyOjtPolicyService {

  private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
  private final AuthService authService;

  @Override
  @Transactional
  public CompanyOjtPolicyListResponseDto getCompanyOjtPolicies(LoginUserDto loginUser) {

    UUID companyId = loginUser.getCompanyId();
    authService.validateCompanyAdmin(loginUser, companyId);

    List<CompanyOjtPolicyEntity> policyEntities =
        companyOjtPolicyRepository.findByCompanyId(companyId);

    LocalDate today = LocalDate.now();
    for (CompanyOjtPolicyEntity policy : policyEntities) {
      LocalDate from = policy.getEffectiveFrom().toLocalDate();
      LocalDate to = policy.getEffectiveTo().toLocalDate();

      if (!today.isBefore(from) && !today.isAfter(to)) {
        policy.activate();
      } else {
        policy.deactivate();
      }
    }
    companyOjtPolicyRepository.saveAll(policyEntities);

    return CompanyOjtPolicyListResponseDto.from(companyId, policyEntities);
  }

  @Override
  @Transactional(readOnly = true)
  public CompanyOjtPolicyEntity getCompanyOjtPolicyById(String policyId, LoginUserDto loginUser) {
    UUID policyUuid = UUID.fromString(policyId);
    CompanyOjtPolicyEntity policy =
        companyOjtPolicyRepository
            .findById(policyUuid)
            .orElseThrow(() -> new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND));

    // 회사 관리자뿐 아니라 같은 회사 소속 사용자도 조회 가능하도록 허용
    UUID loginCompanyId = loginUser.getCompanyId();
    if (loginCompanyId == null || !policy.getCompanyId().equals(loginCompanyId)) {
      throw new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND);
    }

    return policy;
  }

  @Override
  @Transactional
  public void registerCompanyOjtPolicy(
      CompanyOjtPolicyRegisterRequestDto request, LoginUserDto loginUser) {

    UUID companyId = loginUser.getCompanyId();
    authService.validateCompanyAdmin(loginUser, companyId);

    // 같은 버전, 같은 회사, 같은 연도의 정책이 있는지 확인
    if (companyOjtPolicyRepository
        .findByVersionAndCompanyIdAndYear(request.getVersion(), companyId, request.getYear())
        .isPresent()) {
      throw new CustomException(ErrorCode.DUPLICATE_OJT_POLICY_VERSION);
    }

    CompanyOjtPolicyEntity newPolicy = CompanyOjtPolicyEntity.from(request, companyId);
    companyOjtPolicyRepository.save(newPolicy);
  }
}
