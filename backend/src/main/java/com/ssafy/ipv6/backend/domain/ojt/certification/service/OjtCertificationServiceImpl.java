package com.ssafy.ipv6.backend.domain.ojt.certification.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.company.service.CompanyService;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.request.UserOjtCertificationRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.OjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.UserOjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import com.ssafy.ipv6.backend.domain.ojt.certification.repository.OjtCertificationRepository;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressResponseDto;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OjtCertificationServiceImpl implements OjtCertificationService {

    private final OjtCertificationRepository ojtCertificationRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
    private final AuthService authService;

    @Override
    public UserOjtCertificationResponseDto getUserOjtCertification(LoginUserDto loginUser, UUID userId) {

        authService.validateSelfOrAdmin(loginUser, userId);

        List<OjtCertificationEntity> userOjtProgressEntities = ojtCertificationRepository.findAllByUserId(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.CERTIFICATION_NOT_FOUND));

        CompanyEntity companyEntity = companyRepository.findByCompanyId(loginUser.getCompanyId())
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        String companyName = companyEntity.getCompanyName();

        return UserOjtCertificationResponseDto.from(userOjtProgressEntities, companyEntity.getCompanyName());
    }

    @Override
    public OjtCertificationResponseDto registUserOjtCertification(UserOjtCertificationRequestDto request, LoginUserDto loginUser) {

        authService.validateSelfOrAdmin(loginUser, request.getUserId());

        UserEntity userEntity = userRepository.findByUserId(request.getUserId())
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        CompanyEntity companyEntity = companyRepository.findByCompanyId(request.getCompanyId())
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        CompanyOjtPolicyEntity companyOjtPolicyEntity = companyOjtPolicyRepository.findByPolicyId(request.getPolicyId())
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_POLICY_NOT_FOUND));

        OjtCertificationEntity newCertification = OjtCertificationEntity.builder()
            .userId(request.getUserId())
            .companyId(request.getCompanyId())
            .policyId(request.getPolicyId())
            .finalScore(request.getFinalScore())
            .issuedAt(request.getIssuedAt())
            .build();

        OjtCertificationEntity savedCertification = ojtCertificationRepository.save(newCertification);

        return OjtCertificationResponseDto.from(savedCertification, companyEntity.getCompanyName());
    }
}
