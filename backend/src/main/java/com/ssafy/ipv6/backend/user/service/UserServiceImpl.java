package com.ssafy.ipv6.backend.user.service;

import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.auth.service.PasswordAuthService;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import com.ssafy.ipv6.backend.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.rank.respository.RankRepository;
import com.ssafy.ipv6.backend.user.dto.request.UserUpdateRequestDto;
import com.ssafy.ipv6.backend.user.dto.response.UserInfoResponseDto;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import com.ssafy.ipv6.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserServiceImpl implements UserService{

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final RankRepository rankRepository;
    private final PasswordAuthService passwordAuthService;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void updateUser(String email, UserUpdateRequestDto request) {

        // 빈 문자열 검증
        validateNotBlank(request.getName(), "이름");
        validateNotBlank(request.getPhoneNumber(), "전화번호");

        UserEntity user = userRepository.findByEmail(email)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 비밀번호 인증 상태 확인
        String userId = String.valueOf(user.getUserId());
        if (!passwordAuthService.isAuthenticated(userId)) {
            throw new CustomException(ErrorCode.PASSWORD_AUTH_REQUIRED);
        }

        user.updateProfile(request);

        // 수정 완료 후 인증 상태 삭제
        passwordAuthService.deleteAuthStatus(userId);
    }

    private void validateNotBlank(String value, String fieldName) {
        if (value != null && value.isBlank()) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }
    }

    @Override
    public UserInfoResponseDto getUser(String email) {

        UserEntity user = userRepository.findByEmail(email)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        return UserInfoResponseDto.from(user);
    }

    @Override
    public void verifyPassword(String password, LoginUserDto loginUser) {

        UserEntity userEntity = userRepository.findByUserId(loginUser.getUserId())
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if (!passwordEncoder.matches(password, userEntity.getPassword())) {
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        // 비밀번호 인증 성공 시 Redis에 상태 저장 (5분간 유효)
        passwordAuthService.saveAuthStatus(String.valueOf(loginUser.getUserId()));
    }
}
