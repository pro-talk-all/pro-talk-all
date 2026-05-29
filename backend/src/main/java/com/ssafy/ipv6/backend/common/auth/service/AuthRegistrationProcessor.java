package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.auth.dto.SignUpRequestDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.OjtProgressStatus;
import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import com.ssafy.ipv6.backend.domain.ojt.progress.repository.UserOjtProgressRepository;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.rank.repository.RankRepository;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import java.sql.Date;
import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AuthRegistrationProcessor {

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;
  private final CompanyRepository companyRepository;
  private final RankRepository rankRepository;
  private final LearningStatisticsRepository learningStatisticsRepository;
  private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
  private final UserOjtProgressRepository userOjtProgressRepository;

  void register(SignUpRequestDto request) {
    if (userRepository.findByEmail(request.getEmail()).isPresent()) {
      throw new CustomException(ErrorCode.DUPLICATE_EMAIL);
    }

    String encodedPassword = passwordEncoder.encode(request.getPassword());
    UserEntity savedUser = userRepository.save(createUser(request, encodedPassword));

    initializeLearningStatistics(savedUser);
    initializeOjtProgress(savedUser);
  }

  private UserEntity createUser(SignUpRequestDto request, String encodedPassword) {
    String companyName = request.getCompanyName();
    if (companyName == null) {
      return UserEntity.fromGeneralUser(request, encodedPassword);
    }

    CompanyEntity company = getCompanyByName(companyName);
    RankEntity rank = getRankByCompanyName(companyName, request.getRankName());

    return UserEntity.fromCompanyUser(request, encodedPassword, company, rank);
  }

  private CompanyEntity getCompanyByName(String companyName) {
    return companyRepository
        .findByCompanyName(companyName)
        .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));
  }

  private RankEntity getRankByCompanyName(String companyName, String rankName) {
    return rankRepository
        .findByCompany_CompanyNameAndRankName(companyName, rankName)
        .orElseThrow(() -> new CustomException(ErrorCode.RANK_NOT_FOUND));
  }

  private void initializeLearningStatistics(UserEntity user) {
    LearningStatisticsEntity newStatistics =
        LearningStatisticsEntity.builder().userId(user.getUserId()).build();
    learningStatisticsRepository.save(newStatistics);
  }

  private void initializeOjtProgress(UserEntity user) {
    if (user.getCompany() == null) {
      return;
    }

    Date today = Date.valueOf(LocalDate.now());
    Optional<CompanyOjtPolicyEntity> activePolicy =
        companyOjtPolicyRepository.findActivePolicyByDate(user.getCompany().getCompanyId(), today);

    activePolicy.ifPresent(policy -> initializeOjtProgress(user, policy));
  }

  private void initializeOjtProgress(UserEntity user, CompanyOjtPolicyEntity policy) {
    if (userOjtProgressRepository.existsByUserIdAndPolicyId(
        user.getUserId(), policy.getPolicyId())) {
      return;
    }

    UserOjtProgressEntity newProgress =
        UserOjtProgressEntity.builder()
            .progressId(UUID.randomUUID())
            .userId(user.getUserId())
            .companyId(user.getCompany().getCompanyId())
            .policyId(policy.getPolicyId())
            .passDeckCount(0)
            .simulCount(0)
            .totalScore(0)
            .status(OjtProgressStatus.IN_PROGRESS)
            .isActive(true)
            .build();
    userOjtProgressRepository.save(newProgress);
  }
}
