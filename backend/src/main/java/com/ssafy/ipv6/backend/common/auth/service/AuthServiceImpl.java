package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.auth.dto.IssuedTokenDto;
import com.ssafy.ipv6.backend.common.auth.dto.LoginRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.dto.SignUpRequestDto;
import com.ssafy.ipv6.backend.common.auth.entity.LoginResult;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import java.util.UUID;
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
  private final LoginLogService loginLogService;
  private final AuthRegistrationProcessor authRegistrationProcessor;
  private final AuthTokenManager authTokenManager;

  @Override
  public IssuedTokenDto login(LoginRequestDto request, String ipAddress, String userAgent) {
    UserEntity user =
        userRepository
            .findByEmail(request.getEmail())
            .orElseThrow(() -> invalidCredentials(null, ipAddress, userAgent));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
      throw invalidCredentials(user.getUserId(), ipAddress, userAgent);
    }

    loginLogService.saveLoginLog(user.getUserId(), LoginResult.SUCCESS, ipAddress, userAgent);

    return authTokenManager.issue(user);
  }

  private CustomException invalidCredentials(UUID userId, String ipAddress, String userAgent) {
    loginLogService.saveLoginLog(userId, LoginResult.FAILURE, ipAddress, userAgent);
    return new CustomException(ErrorCode.INVALID_CREDENTIALS);
  }

  @Override
  @Transactional
  public void signUp(SignUpRequestDto request) {
    authRegistrationProcessor.register(request);
  }

  @Override
  public IssuedTokenDto refresh(String refreshToken) {
    UserEntity user =
        userRepository
            .findByUserId(authTokenManager.validateRefreshTokenAndGetUserId(refreshToken))
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

    return authTokenManager.issue(user);
  }

  @Override
  public void logout(String refreshToken) {
    authTokenManager.deleteIfValid(refreshToken);
  }

  @Override
  public void validateCompanyAdmin(LoginUserDto loginUser, UUID companyId) {

    if (loginUser.getRole() != UserRole.COMPANYADMIN
        || loginUser.getCompanyId() == null
        || !companyId.equals(loginUser.getCompanyId())) {
      throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
    }
  }

  @Override
  public void validateSelfOrAdmin(LoginUserDto loginUser, UUID userId) {

    UserRole userRole = loginUser.getRole();
    boolean isAdmin =
        userRole.equals(UserRole.SERVICEADMIN) || userRole.equals(UserRole.COMPANYADMIN);

    boolean isSelf = loginUser.getUserId().equals((userId));

    if (!isAdmin && !isSelf) {
      throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
    }
  }
}
