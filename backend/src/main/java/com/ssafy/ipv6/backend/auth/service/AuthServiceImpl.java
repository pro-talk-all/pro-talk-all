package com.ssafy.ipv6.backend.auth.service;

import com.ssafy.ipv6.backend.Provider.JwtProvider;
import com.ssafy.ipv6.backend.auth.dto.Request.LoginRequestDto;
import com.ssafy.ipv6.backend.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.auth.dto.Response.LoginResponseDto;
import com.ssafy.ipv6.backend.user.entity.User;
import com.ssafy.ipv6.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;
    private final RefreshTokenService refreshTokenService;

    @Override
    public LoginResponseDto login(LoginRequestDto request) {
        // 1. 이메일로 사용자 조회
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("이메일 또는 비밀번호가 일치하지 않습니다."));

        // 2. 비밀번호 검증
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("이메일 또는 비밀번호가 일치하지 않습니다.");
        }

        // 3. 토큰 생성
        String userId = String.valueOf(user.getId());
        String accessToken = jwtProvider.createAccessToken(userId);
        String refreshToken = jwtProvider.createRefreshToken(userId);

        // 4. Refresh Token Redis에 저장
        refreshTokenService.saveRefreshToken(userId, refreshToken);

        return new LoginResponseDto(accessToken, refreshToken);
    }

    @Override
    @Transactional
    public void signUp(SignUpRequestDto request) {
        // 1. 이메일 중복 확인
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("이미 존재하는 이메일입니다.");
        }

        // 2. 회원가입
        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName())
                .build();

        userRepository.save(user);
    }
}
