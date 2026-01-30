package com.ssafy.ipv6.backend.domain.ojt.progress.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.CompanyOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import com.ssafy.ipv6.backend.domain.ojt.progress.repository.UserOjtProgressRespository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserOjtProgressServiceImpl implements UserOjtProgressService{

    private final UserOjtProgressRespository userOjtProgressRespository;
    private final AuthService authService;

    @Override
    public CompanyOjtProgressListResponseDto getCompanyOjtProgressList(LoginUserDto loginUser) {

        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        List<UserOjtProgressEntity> userOjtProgressEntities =
            userOjtProgressRespository.findAllByCompanyId(companyId);

        return CompanyOjtProgressListResponseDto.from(userOjtProgressEntities);
    }

    @Override
    public UserOjtProgressResponseDto getUserOjtProgress(LoginUserDto loginUser, UUID userId) {

        authService.validateSelfOrAdmin(loginUser, userId);

        UserOjtProgressEntity progressEntity = userOjtProgressRespository.findByUserId(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.OJT_PROGRESS_NOT_FOUND));

        return UserOjtProgressResponseDto.from(progressEntity);
    }
}
