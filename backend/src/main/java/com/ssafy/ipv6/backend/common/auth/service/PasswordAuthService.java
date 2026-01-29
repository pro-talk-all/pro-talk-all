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

    public void saveAuthStatus(String userId) {
        String key = PASSWORD_VERIFY_PREFIX + userId;
        redisTemplate.opsForValue().set(
            key,
            "authenticated",
            EXPIRATION_MINUTES,
            TimeUnit.MINUTES
        );
    }

    public boolean isAuthenticated(String userId) {
        String key = PASSWORD_VERIFY_PREFIX + userId;
        return Boolean.TRUE.equals(redisTemplate.hasKey(key));
    }

    public void deleteAuthStatus(String userId) {
        String key = PASSWORD_VERIFY_PREFIX + userId;
        redisTemplate.delete(key);
    }
}
