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
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // OPTIONS 요청은 통과
        // CORS 사전 검사 요청을 무시하기 위함.
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        // --- NEW LOGIC FOR GET EXCLUSION ---
        // 특정 GET 요청은 인증 없이 통과
        if (HttpMethod.GET.matches(request.getMethod())) {
            String requestURI = request.getRequestURI();
            for (String path : EXCLUDED_GET_PATHS) {
                // Check if the request URI starts with an excluded path.
                // This covers /api/v1/companies, /api/v1/companies/, /api/v1/companies/{id} etc.
                if (requestURI.startsWith(path)) {
                    return true;
                }
            }
        }
        // --- END NEW LOGIC ---

        String token = resolveToken(request);

        if (token == null || !jwtProvider.validateToken(token)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json;charset=UTF-8");
            response.getWriter().write("{\"message\": \"Unauthorized\"}");
            return false;
        }

        // 사용자 ID를 request attribute에 저장
        String userId = jwtProvider.getUserId(token);
        request.setAttribute("userId", userId);

        return true;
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
