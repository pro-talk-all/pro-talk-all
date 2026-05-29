package com.ssafy.ipv6.backend.domain.ojt.certification.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.request.UserOjtCertificationRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.OjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.UserOjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import com.ssafy.ipv6.backend.domain.ojt.certification.repository.OjtCertificationRepository;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OjtCertificationServiceImpl implements OjtCertificationService {

  private final OjtCertificationRepository ojtCertificationRepository;
  private final CompanyRepository companyRepository;
  private final UserRepository userRepository;
  private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
  private final AuthService authService;

  @Override
  public UserOjtCertificationResponseDto getUserOjtCertification(
      LoginUserDto loginUser, UUID userId) {

    authService.validateSelfOrAdmin(loginUser, userId);
    UserEntity user = getUser(userId);
    UUID companyId = getUserCompanyId(user);

    List<OjtCertificationEntity> certifications =
        ojtCertificationRepository.findAllByUserId(userId);

    return UserOjtCertificationResponseDto.from(
        certifications, getCompany(companyId).getCompanyName());
  }

  @Override
  public OjtCertificationResponseDto issueUserOjtCertification(
      UUID userId, UserOjtCertificationRequestDto request, LoginUserDto loginUser) {
    if (ojtCertificationRepository.existsByUserId(userId)) {
      throw new CustomException(ErrorCode.CERTIFICATE_ALREADY_ISSUED);
    }

    UserEntity user = getUser(userId);
    CompanyOjtPolicyEntity policy = getPolicy(request.getPolicyId());
    UUID companyId = getUserCompanyId(user);
    validatePolicyCompany(policy, companyId);
    authService.validateCompanyAdmin(loginUser, companyId);

    CompanyEntity company = getCompany(companyId);

    OjtCertificationEntity newCertification =
        OjtCertificationEntity.builder()
            .userId(userId)
            .companyId(companyId)
            .policyId(request.getPolicyId())
            .finalScore(request.getFinalScore())
            .issuedAt(request.getIssuedAt())
            .build();

    OjtCertificationEntity savedCertification = ojtCertificationRepository.save(newCertification);

    return OjtCertificationResponseDto.from(savedCertification, company.getCompanyName());
  }

  private UserEntity getUser(UUID userId) {
    return userRepository
        .findByUserId(userId)
        .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
  }

  private CompanyOjtPolicyEntity getPolicy(UUID policyId) {
    return companyOjtPolicyRepository
        .findByPolicyId(policyId)
        .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_POLICY_NOT_FOUND));
  }

  private UUID getUserCompanyId(UserEntity user) {
    if (user.getCompany() == null) {
      throw new CustomException(ErrorCode.USER_NOT_IN_COMPANY);
    }
    return user.getCompany().getCompanyId();
  }

  private void validatePolicyCompany(CompanyOjtPolicyEntity policy, UUID companyId) {
    if (!companyId.equals(policy.getCompanyId())) {
      throw new CustomException(ErrorCode.COMPANY_POLICY_NOT_FOUND);
    }
  }

  private CompanyEntity getCompany(UUID companyId) {
    return companyRepository
        .findByCompanyId(companyId)
        .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));
  }
}
