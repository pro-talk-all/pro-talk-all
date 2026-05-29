package com.ssafy.ipv6.backend.domain.simulation.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SimulationAccessValidator {

  private final UserRepository userRepository;

  UserEntity validateAndGetUser(UUID userId) {
    if (userId == null) {
      throw new CustomException(ErrorCode.UNAUTHORIZED_USER);
    }

    return userRepository
        .findById(userId)
        .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
  }

  void validateReadableTarget(UUID targetUserId, UUID currentUserId) {
    UserEntity currentUser = validateAndGetUser(currentUserId);
    checkPermission(currentUser, targetUserId);

    if (!userRepository.existsById(targetUserId)) {
      throw new CustomException(ErrorCode.USER_NOT_FOUND);
    }
  }

  void validateReadableTarget(UserEntity currentUser, UUID targetUserId) {
    checkPermission(currentUser, targetUserId);
  }

  private void checkPermission(UserEntity currentUser, UUID targetUserId) {
    if (currentUser.getRole() == UserRole.USER && !currentUser.getUserId().equals(targetUserId)) {
      throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
    }
  }
}
