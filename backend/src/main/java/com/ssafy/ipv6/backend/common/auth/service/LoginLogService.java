package com.ssafy.ipv6.backend.common.auth.service;

import com.ssafy.ipv6.backend.common.auth.entity.LoginLogEntity;
import com.ssafy.ipv6.backend.common.auth.entity.LoginResult;
import com.ssafy.ipv6.backend.common.auth.repository.LoginLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LoginLogService {

    private final LoginLogRepository loginLogRepository;

    @Async
    @Transactional
    public void saveLoginLog(UUID userId, LoginResult result, String ipAddress, String userAgent) {
        LoginLogEntity loginLog = LoginLogEntity.of(userId, result, ipAddress, userAgent);
        loginLogRepository.save(loginLog);
    }
}
