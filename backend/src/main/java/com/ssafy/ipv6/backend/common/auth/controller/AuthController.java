package com.ssafy.ipv6.backend.common.auth.controller;

import com.ssafy.ipv6.backend.common.Provider.JwtProvider;
import com.ssafy.ipv6.backend.common.auth.dto.Request.LoginRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.Response.LoginResponseDto;
import com.ssafy.ipv6.backend.common.auth.dto.Response.TokenResponseDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.auth.util.CookieUtil;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Auth", description = "인증 API")
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final JwtProvider jwtProvider;
    private final AuthService authService;

    @Operation(summary = "로그인", description = "이메일과 비밀번호로 로그인합니다.")
    @PostMapping("/login")
    public ResponseEntity<?> login(
        @Valid @RequestBody LoginRequestDto request,
        HttpServletRequest httpRequest
    ) {
        String ipAddress = getClientIp(httpRequest);
        String userAgent = httpRequest.getHeader("User-Agent");

        if (userAgent == null) {
            userAgent = "Unknown";
        }

        LoginResponseDto result = authService.login(request, ipAddress, userAgent);

        ResponseCookie cookie = CookieUtil.createRefreshTokenCookie(
                result.getRefreshToken(),
                jwtProvider.getRefreshExpiration()
        );

        TokenResponseDto tokenResponse = new TokenResponseDto(result.getAccessToken(), result.getRole());
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(ResponseDto.<TokenResponseDto>builder()
                        .code("SUCCESS")
                        .message("로그인이 성공적으로 처리되었습니다.")
                        .data(tokenResponse)
                        .build());
    }

    @Operation(summary = "회원가입", description = "이메일과 비밀번호로 회원가입합니다.")
    @PostMapping("/signup")
    public ResponseEntity<ResponseDto<Void>> signUp(
        @Valid @RequestBody SignUpRequestDto request
    ) {
        authService.signUp(request);
        return ResponseDto.success(HttpStatus.CREATED, "회원가입이 성공적으로 처리되었습니다.", null);
    }

    @Operation(summary = "토큰 재발급", description = "Refresh Token으로 새로운 Access Token을 발급합니다.")
    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(HttpServletRequest request) {
        String refreshToken = CookieUtil.getRefreshTokenFromCookie(request);

        try {
            LoginResponseDto result = authService.refresh(refreshToken);

            ResponseCookie cookie = CookieUtil.createRefreshTokenCookie(
                    result.getRefreshToken(),
                    jwtProvider.getRefreshExpiration()
            );

            TokenResponseDto tokenResponse = new TokenResponseDto(result.getAccessToken(), result.getRole());
            return ResponseEntity.ok()
                    .header(HttpHeaders.SET_COOKIE, cookie.toString())
                    .body(ResponseDto.<TokenResponseDto>builder()
                            .code("SUCCESS")
                            .message("토큰이 성공적으로 재발급되었습니다.")
                            .data(tokenResponse)
                            .build());
        } catch (IllegalArgumentException e) {
            return ResponseDto.invalidToken();
        }
    }

    @Operation(summary = "로그아웃", description = "Refresh Token을 삭제하여 로그아웃합니다.")
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        String refreshToken = CookieUtil.getRefreshTokenFromCookie(request);

        authService.logout(refreshToken);

        ResponseCookie cookie = CookieUtil.deleteRefreshTokenCookie();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(ResponseDto.<Void>builder()
                        .code("SUCCESS")
                        .message("로그아웃이 성공적으로 처리되었습니다.")
                        .build());
    }

    private String getClientIp(HttpServletRequest request) {
        String[] headers = {"X-Forwarded-For", "Proxy-Client-IP", "WL-Proxy-Client-IP"};

        for (String header : headers) {
            String ip = request.getHeader(header);
            if (ip != null && !ip.isEmpty() && !"unknown".equalsIgnoreCase(ip)) {
                return ip.contains(",") ? ip.split(",")[0].trim() : ip;
            }
        }
        return request.getRemoteAddr();
    }
}
