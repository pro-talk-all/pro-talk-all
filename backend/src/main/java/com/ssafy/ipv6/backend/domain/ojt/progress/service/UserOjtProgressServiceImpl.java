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
import com.ssafy.ipv6.backend.domain.ojt.progress.repository.UserOjtProgressRespository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserOjtProgressServiceImpl implements UserOjtProgressService{

    private final UserOjtProgressRespository userOjtProgressRespository;
    private final CompanyOjtPolicyRepository companyOjtPolicyRepository;
    private final AuthService authService;

    @Override
    public CompanyOjtProgressListResponseDto getCompanyOjtProgressList(LoginUserDto loginUser) {

        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        List<UserOjtProgressEntity> userOjtProgressEntities =
            userOjtProgressRespository.findAllByCompanyId(companyId)
                .orElseThrow(() -> new CustomException(ErrorCode.OJT_PROGRESS_NOT_FOUND));

        return CompanyOjtProgressListResponseDto.from(userOjtProgressEntities);
    }

    @Override
    public UserOjtProgressListResponseDto getUserOjtProgressList(LoginUserDto loginUser, UUID userId) {

        authService.validateSelfOrAdmin(loginUser, userId);

        List<UserOjtProgressEntity> userOjtProgressEntities =
            userOjtProgressRespository.findAllByUserId(loginUser.getUserId())
                .orElseThrow(() -> new CustomException(ErrorCode.OJT_PROGRESS_NOT_FOUND));


        return UserOjtProgressListResponseDto.from(userOjtProgressEntities);
    }

    @Override
    public OjtProgressResponseDto getUserOjtProgress(LoginUserDto loginUser, UUID userId) {

        authService.validateSelfOrAdmin(loginUser, userId);

        UserOjtProgressEntity progressEntity = userOjtProgressRespository.findByUserId(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.OJT_PROGRESS_NOT_FOUND));

        return OjtProgressResponseDto.from(progressEntity);
    }

    @Override
    @Transactional
    public void updateProgressAfterSimulation(UUID userId, Integer score) {
        // 1. 현재 활성화된 사용자의 OJT 진행 상태를 가져옴
        Optional<UserOjtProgressEntity> progressOpt = userOjtProgressRespository.findByUserIdAndIsActiveTrue(userId);

        // OJT 진행 상태가 없으면 아무것도 하지 않음
        if (progressOpt.isEmpty()) {
            return;
        }
        UserOjtProgressEntity progress = progressOpt.get();

        // 2. OJT 정책 정보를 가져옴
        CompanyOjtPolicyEntity policy = companyOjtPolicyRepository.findById(progress.getPolicyId())
                .orElseThrow(() -> new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND));


        // 3. 시뮬레이션 결과 반영
        progress.addSimulationResult(score);

        // 4. OJT 완료 여부 확인 및 상태 업데이트
        progress.checkForCompletion(policy);

        userOjtProgressRespository.save(progress);
    }

    @Override
    @Transactional
    public void updateProgressAfterVocabTest(UUID userId, boolean isPassed) {
        // 테스트를 통과하지 못했다면 아무것도 하지 않음
        if (!isPassed) {
            return;
        }

        // 1. 현재 활성화된 사용자의 OJT 진행 상태를 가져옴
        Optional<UserOjtProgressEntity> progressOpt = userOjtProgressRespository.findByUserIdAndIsActiveTrue(userId);

        // OJT 진행 상태가 없으면 아무것도 하지 않음
        if (progressOpt.isEmpty()) {
            return;
        }
        UserOjtProgressEntity progress = progressOpt.get();

        // 2. OJT 정책 정보를 가져옴
        CompanyOjtPolicyEntity policy = companyOjtPolicyRepository.findById(progress.getPolicyId())
                .orElseThrow(() -> new CustomException(ErrorCode.OJT_POLICY_NOT_FOUND));

        // 3. 단어장 통과 횟수 증가
        progress.incrementPassDeckCount();

        // 4. OJT 완료 여부 확인 및 상태 업데이트
        progress.checkForCompletion(policy);

        userOjtProgressRespository.save(progress);
    }
}
