package com.ssafy.ipv6.backend.domain.ojt.progress.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.CompanyOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.OjtProgressResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import com.ssafy.ipv6.backend.domain.ojt.progress.repository.UserOjtProgressRepository;
import java.util.List;
import java.util.UUID;
import java.util.function.Consumer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserOjtProgressServiceImpl implements UserOjtProgressService {

  private final UserOjtProgressRepository userOjtProgressRepository;
  private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
  private final AuthService authService;

  @Override
  public CompanyOjtProgressListResponseDto getCompanyOjtProgressList(LoginUserDto loginUser) {

    UUID companyId = loginUser.getCompanyId();
    authService.validateCompanyAdmin(loginUser, companyId);

    List<UserOjtProgressEntity> userOjtProgressEntities =
        userOjtProgressRepository.findAllByCompanyId(companyId);

    return CompanyOjtProgressListResponseDto.from(userOjtProgressEntities);
  }

  @Override
  public UserOjtProgressListResponseDto getUserOjtProgressList(
      LoginUserDto loginUser, UUID userId) {

    authService.validateSelfOrAdmin(loginUser, userId);

    List<UserOjtProgressEntity> userOjtProgressEntities =
        userOjtProgressRepository.findAllByUserId(userId);

    return UserOjtProgressListResponseDto.from(userOjtProgressEntities);
  }

  @Override
  public OjtProgressResponseDto getUserOjtProgress(LoginUserDto loginUser, UUID userId) {

    authService.validateSelfOrAdmin(loginUser, userId);

    UserOjtProgressEntity progressEntity =
        userOjtProgressRepository
            .findByUserId(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.OJT_PROGRESS_NOT_FOUND));

    return OjtProgressResponseDto.from(progressEntity);
  }

  @Override
  @Transactional
  public void updateProgressAfterSimulation(UUID userId, Integer score) {
    updateActiveProgress(userId, progress -> progress.addSimulationResult(score));
  }

  @Override
  @Transactional
  public void updateProgressAfterVocabTest(UUID userId, boolean isPassed) {
    // 테스트를 통과하지 못했다면 아무것도 하지 않음
    if (!isPassed) {
      return;
    }

    updateActiveProgress(userId, UserOjtProgressEntity::incrementPassDeckCount);
  }

  private void updateActiveProgress(UUID userId, Consumer<UserOjtProgressEntity> updateAction) {
    userOjtProgressRepository
        .findByUserIdAndIsActiveTrue(userId)
        .ifPresent(
            progress -> {
              CompanyOjtPolicyEntity policy = getPolicy(progress.getPolicyId());
              updateAction.accept(progress);
              progress.checkForCompletion(policy);
              userOjtProgressRepository.save(progress);
            });
  }

  private CompanyOjtPolicyEntity getPolicy(UUID policyId) {
    return companyOjtPolicyRepository
        .findById(policyId)
        .orElseThrow(() -> new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND));
  }
}
