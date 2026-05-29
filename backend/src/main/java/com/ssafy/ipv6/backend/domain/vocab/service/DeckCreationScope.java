package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import java.util.UUID;

record DeckCreationScope(
    DeckType deckType, UUID ownerUserId, UUID ownerCompanyId, Integer deckReqStudyCount) {

  static DeckCreationScope from(LoginUserDto loginUser, DeckCreateRequestDto request) {
    UserRole userRole = loginUser.getRole();

    if (userRole == UserRole.SERVICEADMIN) {
      return new DeckCreationScope(DeckType.OFFICIAL, null, null, null);
    }

    if (userRole == UserRole.COMPANYADMIN) {
      if (request.getDeckReqStudyCount() == null) {
        throw new CustomException(ErrorCode.INVALID_INPUT);
      }

      UUID ownerCompanyId = loginUser.getCompanyId();
      if (ownerCompanyId == null) {
        throw new CustomException(ErrorCode.COMPANY_NOT_FOUND);
      }

      return new DeckCreationScope(
          DeckType.SHARED, null, ownerCompanyId, request.getDeckReqStudyCount());
    }

    if (userRole == UserRole.USER) {
      return new DeckCreationScope(DeckType.PRIVATE, loginUser.getUserId(), null, null);
    }

    throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
  }
}
