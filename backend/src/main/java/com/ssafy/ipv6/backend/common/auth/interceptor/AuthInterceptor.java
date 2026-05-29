package com.ssafy.ipv6.backend.common.auth.interceptor;

import com.ssafy.ipv6.backend.common.auth.provider.JwtProvider;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
@RequiredArgsConstructor
public class AuthInterceptor implements HandlerInterceptor {

  private static final String AUTHORIZATION_HEADER = "Authorization";
  private static final String BEARER_PREFIX = "Bearer ";
  private static final String USER_ID_ATTRIBUTE = "userId";

  private final JwtProvider jwtProvider;

  private static final List<String> EXCLUDED_GET_PATHS = List.of("/api/v1/companies");

  @Override
  public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
      throws IOException {
    if (isPreflightRequest(request)) {
      return true;
    }

    String token = resolveToken(request).orElse(null);
    if (token != null && jwtProvider.validateToken(token)) {
      request.setAttribute(USER_ID_ATTRIBUTE, jwtProvider.getUserId(token));
      return true;
    }

    if (isExcludedGetRequest(request)) {
      return true;
    }

    writeUnauthorizedResponse(response);
    return false;
  }

  private boolean isPreflightRequest(HttpServletRequest request) {
    return HttpMethod.OPTIONS.matches(request.getMethod());
  }

  private boolean isExcludedGetRequest(HttpServletRequest request) {
    return HttpMethod.GET.matches(request.getMethod())
        && EXCLUDED_GET_PATHS.contains(request.getRequestURI());
  }

  private void writeUnauthorizedResponse(HttpServletResponse response) throws IOException {
    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
    response.setContentType("application/json;charset=UTF-8");
    response.getWriter().write("{\"message\": \"Unauthorized\"}");
  }

  private Optional<String> resolveToken(HttpServletRequest request) {
    String bearerToken = request.getHeader(AUTHORIZATION_HEADER);
    if (bearerToken != null && bearerToken.startsWith(BEARER_PREFIX)) {
      return Optional.of(bearerToken.substring(BEARER_PREFIX.length()));
    }
    return Optional.empty();
  }
}
