package com.ssafy.ipv6.backend.common.auth.interceptor;

import com.ssafy.ipv6.backend.common.Provider.JwtProvider;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.http.HttpMethod; // NEW IMPORT

import java.util.Arrays; // NEW IMPORT
import java.util.List; // NEW IMPORT

@Component
@RequiredArgsConstructor
public class AuthInterceptor implements HandlerInterceptor {

    private static final String AUTHORIZATION_HEADER = "Authorization";
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtProvider jwtProvider;

    // Define paths to exclude from authentication for GET requests
    // Using "/api/v1/companies" as a base to match all sub-paths starting with it.
    private static final List<String> EXCLUDED_GET_PATHS = Arrays.asList(
            "/api/v1/companies" // Matches /api/v1/companies, /api/v1/companies/, /api/v1/companies/{id} etc.
    );

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {
        // OPTIONS 요청은 통과
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        String token = resolveToken(request);
        boolean isValidToken = token != null && jwtProvider.validateToken(token);

        if (isValidToken) {
            // 사용자 ID를 request attribute에 저장
            String userId = jwtProvider.getUserId(token);
            request.setAttribute("userId", userId);
            return true;
        }

        // --- NEW LOGIC FOR GET EXCLUSION ---
        // 토큰이 없거나 유효하지 않은 경우, 제외 경로인지 확인
        if (HttpMethod.GET.matches(request.getMethod())) {
            String requestURI = request.getRequestURI();
            for (String path : EXCLUDED_GET_PATHS) {
                // Check if the request URI starts with an excluded path.
                // This covers /api/v1/companies, /api/v1/companies/, /api/v1/companies/{id} etc.
                if (requestURI.equals(path)) {
                    return true;
                }
            }
        }
        // --- END NEW LOGIC ---

        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write("{\"message\": \"Unauthorized\"}");
        return false;
    }

    private String resolveToken(HttpServletRequest request) {
        String bearerToken = request.getHeader(AUTHORIZATION_HEADER);
        if (bearerToken != null && bearerToken.startsWith(BEARER_PREFIX)) {
            // bearer 부분 없애고 토큰만 남겨서 리턴
            return bearerToken.substring(BEARER_PREFIX.length());
        }
        return null;
    }
}
