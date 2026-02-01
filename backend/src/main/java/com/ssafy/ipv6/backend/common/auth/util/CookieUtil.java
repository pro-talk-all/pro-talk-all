package com.ssafy.ipv6.backend.common.auth.util;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseCookie;

public class CookieUtil {

    private static final String REFRESH_TOKEN_COOKIE_NAME = "refreshToken";

    // 로그인 시 refreshToken을 cookie에 저장함
    // sameSite 옵션을 사용하기 위해 ResponseCookie를 사용함.
    public static ResponseCookie createRefreshTokenCookie(String refreshToken, long maxAgeMillis) {
        return ResponseCookie.from(REFRESH_TOKEN_COOKIE_NAME, refreshToken)
                .httpOnly(true)
                .secure(false) // 추후 반드시 변경해야함(secure option은 https에서만 true로 설정 가능)
                .path("/")
                .maxAge(maxAgeMillis / 1000)
                .sameSite("Lax")
                .build();
    }

    // 로그아웃 시 cookie의 refreshToken 삭제
    public static ResponseCookie deleteRefreshTokenCookie() {
        return ResponseCookie.from(REFRESH_TOKEN_COOKIE_NAME, "")
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();
    }

    // Cookie에서 refreshToken 가져오기
    // Cookie에 refreshToken으로 시작하는 이름이 없으면 null 반환
    public static String getRefreshTokenFromCookie(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies();
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (REFRESH_TOKEN_COOKIE_NAME.equals(cookie.getName())) {
                    return cookie.getValue();
                }
            }
        }
        return null;
    }
}
