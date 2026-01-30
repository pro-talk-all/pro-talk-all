package com.ssafy.ipv6.backend.common.auth.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class PasswordAuthService {

    private static final String PASSWORD_VERIFY_PREFIX = "password_verify:";
    private static final long EXPIRATION_MINUTES = 5;

    private final RedisTemplate<String, String> redisTemplate;

    /*
     * 비밀번호 인증 상태 저장 메서드
     * - 인증에 성공 시 호출하는 메서드
     * - redis에 key값과 인증됨 상태, 만료시간을 저장
     * - 만료 시간은 5분으로 설정
     */
    // 비밀번호 인증에 성공했다면 5분간 인증된 상태를 redis에 유지함.
    public void saveAuthStatus(String userId) {
        String key = PASSWORD_VERIFY_PREFIX + userId;
        redisTemplate.opsForValue().set(
            key,
            "authenticated",
            EXPIRATION_MINUTES,
            TimeUnit.MINUTES
        );
    }

    /**
     * 비밀번호 인증된 상태인지 확인하는 메서드
      */
    public boolean isAuthenticated(String userId) {
        String key = PASSWORD_VERIFY_PREFIX + userId;
        return Boolean.TRUE.equals(redisTemplate.hasKey(key));
    }

    /*
     *  인증 정보 삭제 메서드
     *  - 회원정보 수정 후 인증된 상태를 삭제함
     */
    public void deleteAuthStatus(String userId) {
        String key = PASSWORD_VERIFY_PREFIX + userId;
        redisTemplate.delete(key);
    }
}
