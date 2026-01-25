package com.ssafy.ipv6.backend.auth.controller;

import com.ssafy.ipv6.backend.Provider.JwtProvider;
import com.ssafy.ipv6.backend.auth.dto.Response.TokenResponse;
import com.ssafy.ipv6.backend.auth.service.RefreshTokenService;
import com.ssafy.ipv6.backend.auth.util.CookieUtil;
import com.ssafy.ipv6.backend.dto.ResponseDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Auth", description = "인증 API")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final JwtProvider jwtProvider;
    private final RefreshTokenService refreshTokenService;

    @Operation(summary = "토큰 재발급", description = "Refresh Token으로 새로운 Access Token을 발급합니다.")
    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(HttpServletRequest request) {
        String refreshToken = CookieUtil.getRefreshTokenFromCookie(request);

        // Refresh Token 유효성 검증
        if (refreshToken == null || !jwtProvider.validateToken(refreshToken)) {
            return ResponseDto.invalidToken();
        }

        String userId = jwtProvider.getUserId(refreshToken);

        // Redis에 저장된 Refresh Token과 비교
        if (!refreshTokenService.validateRefreshToken(userId, refreshToken)) {
            return ResponseDto.invalidToken();
        }

        // 새로운 토큰 발급
        String newAccessToken = jwtProvider.createAccessToken(userId);
        String newRefreshToken = jwtProvider.createRefreshToken(userId);

        // Redis에 새로운 Refresh Token 저장
        refreshTokenService.saveRefreshToken(userId, newRefreshToken);

        // Refresh Token을 HttpOnly Cookie로 설정
        ResponseCookie cookie = CookieUtil.createRefreshTokenCookie(
                newRefreshToken,
                jwtProvider.getRefreshExpiration()
        );

        TokenResponse tokenResponse = new TokenResponse(newAccessToken);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(ResponseDto.<TokenResponse>builder()
                        .code("SUCCESS")
                        .message("요청이 성공적으로 처리되었습니다.")
                        .data(tokenResponse)
                        .build());
    }

    @Operation(summary = "로그아웃", description = "Refresh Token을 삭제하여 로그아웃합니다.")
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        String refreshToken = CookieUtil.getRefreshTokenFromCookie(request);

        if (refreshToken != null && jwtProvider.validateToken(refreshToken)) {
            String userId = jwtProvider.getUserId(refreshToken);
            refreshTokenService.deleteRefreshToken(userId);
        }

        // Cookie 삭제
        ResponseCookie cookie = CookieUtil.deleteRefreshTokenCookie();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(ResponseDto.<Void>builder()
                        .code("SUCCESS")
                        .message("요청이 성공적으로 처리되었습니다.")
                        .build());
    }
}
