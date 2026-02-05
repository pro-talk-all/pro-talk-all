package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.Provider.JwtProvider;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.dto.Request.LoginRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.Response.LoginResponseDto;
import com.ssafy.ipv6.backend.common.auth.entity.LoginResult;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.mail.service.MailService;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.OjtProgressStatus;
import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import com.ssafy.ipv6.backend.domain.ojt.progress.repository.UserOjtProgressRespository;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.rank.respository.RankRepository;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;
    private final RefreshTokenService refreshTokenService;
    private final MailService mailService;
    private final CompanyRepository companyRepository;
    private final LoginLogService loginLogService;
    private final RankRepository rankRepository;
    private final LearningStatisticsRepository learningStatisticsRepository;
    private final CompanyOjtPolicyRepository companyOjtPolicyRepository; // NEW INJECTION
    private final UserOjtProgressRespository userOjtProgressRespository; // NEW INJECTION

    @Override
    public LoginResponseDto login(LoginRequestDto request, String ipAddress, String userAgent) {
        // 1. 이메일로 사용자 조회
        UserEntity user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            loginLogService.saveLoginLog(null, LoginResult.FAILURE, ipAddress, userAgent);
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        // 2. 비밀번호 검증
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            loginLogService.saveLoginLog(user.getUserId(), LoginResult.FAILURE, ipAddress, userAgent);
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        // 3. 토큰 생성
        String userId = String.valueOf(user.getUserId());
        String accessToken = jwtProvider.createAccessToken(userId);
        String refreshToken = jwtProvider.createRefreshToken(userId);

        // 4. Refresh Token Redis에 저장
        refreshTokenService.saveRefreshToken(userId, refreshToken);

        // 5. 로그인 성공 로그 저장
        loginLogService.saveLoginLog(user.getUserId(), LoginResult.SUCCESS, ipAddress, userAgent);

        return new LoginResponseDto(accessToken, refreshToken, user.getRole());
    }

    @Override
    @Transactional
    public void signUp(SignUpRequestDto request) {
        // 1. 이메일 인증 완료 여부 확인
        // 테스트목적으로 주석처리
        // if (!mailService.isVerified(request.getEmail())) {
        // throw new CustomException(ErrorCode.INVALID_EMAIL);
        // }

        // 2. 이메일 중복 확인
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new CustomException(ErrorCode.DUPLICATE_EMAIL);
        }

        String encodedPassword = passwordEncoder.encode(request.getPassword());

        // 3. 회원가입
        UserEntity user;
        if (request.getCompanyName() != null) {
            CompanyEntity company = companyRepository.findByCompanyName(request.getCompanyName())
                    .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

            RankEntity rank = rankRepository
                    .findByCompany_CompanyNameAndRankName(request.getCompanyName(), request.getRankName())
                    .orElseThrow(() -> new CustomException(ErrorCode.RANK_NOT_FOUND));

            user = UserEntity.fromCompanyUser(request, encodedPassword, company, rank);
        } else {
            user = UserEntity.fromGeneralUser(request, encodedPassword);
        }

        UserEntity savedUser = userRepository.save(user);

        // 4. 학습 통계 및 OJT 진행상태 초기화
        LearningStatisticsEntity newStatistics = LearningStatisticsEntity.builder()
                .userId(savedUser.getUserId())
                .build();
        learningStatisticsRepository.save(newStatistics);

        // 기업 유저인 경우, 활성 OJT 정책을 찾아 진행상태 레코드 생성
        if (savedUser.getCompany() != null) {
            Date today = new Date(System.currentTimeMillis());
            Optional<CompanyOjtPolicyEntity> activePolicy = companyOjtPolicyRepository.findActivePolicyByDate(savedUser.getCompany().getCompanyId(), today);

            activePolicy.ifPresent(policy -> {
                // Check if progress already exists to prevent duplicates
                if (!userOjtProgressRespository.existsByUserIdAndPolicyId(savedUser.getUserId(), policy.getPolicyId())) {
                    UserOjtProgressEntity newProgress = UserOjtProgressEntity.builder()
                            .progressId(UUID.randomUUID()) // Use random UUID
                            .userId(savedUser.getUserId())
                            .companyId(savedUser.getCompany().getCompanyId())
                            .policyId(policy.getPolicyId())
                            .passDeckCount(0)
                            .simulCount(0)
                            .totalScore(0)
                            .status(OjtProgressStatus.IN_PROGRESS)
                            .isActive(true)
                            .build();
                    userOjtProgressRespository.save(newProgress);
                }
            });
        }
    }

    @Override
    public LoginResponseDto refresh(String refreshToken) {
        // 1. Refresh Token 유효성 검증
        if (refreshToken == null || !jwtProvider.validateToken(refreshToken)) {
            throw new CustomException(ErrorCode.INVALID_TOKEN);
        }

        String userId = jwtProvider.getUserId(refreshToken);

        // 2. Redis에 저장된 Refresh Token과 비교
        if (!refreshTokenService.validateRefreshToken(userId, refreshToken)) {
            throw new CustomException(ErrorCode.INVALID_TOKEN);
        }

        // 3. 사용자 조회
        UserEntity user = userRepository.findByUserId(UUID.fromString(userId))
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 4. 새로운 토큰 발급
        String newAccessToken = jwtProvider.createAccessToken(userId);
        String newRefreshToken = jwtProvider.createRefreshToken(userId);

        // 5. Redis에 새로운 Refresh Token 저장
        refreshTokenService.saveRefreshToken(userId, newRefreshToken);

        return new LoginResponseDto(newAccessToken, newRefreshToken, user.getRole());
    }

    @Override
    public void logout(String refreshToken) {
        if (refreshToken != null && jwtProvider.validateToken(refreshToken)) {
            String userId = jwtProvider.getUserId(refreshToken);
            refreshTokenService.deleteRefreshToken(userId);
        }
    }

    @Override
    public void validateCompanyAdmin(LoginUserDto loginUser, UUID companyId) {

        if (loginUser.getRole() != UserRole.COMPANYADMIN ||
                loginUser.getCompanyId() == null ||
                !companyId.equals(loginUser.getCompanyId())) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

    }

    @Override
    public void validateSelfOrAdmin(LoginUserDto loginUser, UUID userId) {

        UserRole userRole = loginUser.getRole();
        boolean isAdmin = userRole.equals(UserRole.SERVICEADMIN) || userRole.equals(UserRole.COMPANYADMIN);

        boolean isSelf = loginUser.getUserId().equals((userId));

        if (!isAdmin && !isSelf) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }
    }
}


