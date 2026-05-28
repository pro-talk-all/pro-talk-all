package com.ssafy.ipv6.backend.common.auth.resolver;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.core.MethodParameter;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.support.WebDataBinderFactory;
import org.springframework.web.context.request.NativeWebRequest;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.method.support.ModelAndViewContainer;

@Component
@RequiredArgsConstructor
public class LoginUserArgumentResolver implements HandlerMethodArgumentResolver {

  private final UserRepository userRepository;

  @Override
  public boolean supportsParameter(MethodParameter parameter) {
    return parameter.hasParameterAnnotation(LoginUser.class);
  }

  @Override
  public Object resolveArgument(
      MethodParameter parameter,
      ModelAndViewContainer mavContainer,
      NativeWebRequest webRequest,
      WebDataBinderFactory binderFactory) {
    HttpServletRequest request = (HttpServletRequest) webRequest.getNativeRequest();

    // AuthInterceptor에서 저장한 userId 가져오기
    String userId = (String) request.getAttribute("userId");

    if (userId == null) {
      throw new CustomException(ErrorCode.UNAUTHORIZED_USER);
    }

    Class<?> parameterType = parameter.getParameterType();

    // UUID 타입이면 userId 반환
    if (parameterType.equals(UUID.class)) {
      return UUID.fromString(userId);
    }

    // String 타입이면 email 반환
    if (parameterType.equals(String.class)) {
      UserEntity user =
          userRepository
              .findByUserId(UUID.fromString(userId))
              .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
      return user.getEmail();
    }

    // LoginUserDto 타입이면 DTO 반환
    if (parameterType.equals(LoginUserDto.class)) {
      UserEntity user =
          userRepository
              .findByUserIdWithCompany(UUID.fromString(userId))
              .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
      return LoginUserDto.from(user);
    }

    // UserEntity 타입이면 Entity 반환
    if (parameterType.equals(UserEntity.class)) {
      return userRepository
          .findByUserIdWithCompany(UUID.fromString(userId))
          .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
    }

    throw new IllegalArgumentException("@LoginUser does not support " + parameterType.getName());
  }
}
