package com.ssafy.ipv6.backend.common.auth.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "login_logs")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class LoginLogEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID loginLogId;

    @Column(name = "user_id", columnDefinition = "BINARY(16)")
    private UUID userId;

    @Column(nullable = false)
    private LocalDateTime loginAt;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LoginResult loginResult;

    @Column(nullable = false)
    private String ipAddress;

    @Column(nullable = false, length = 500)
    private String userAgent;

    @Builder
    private LoginLogEntity(UUID userId, LocalDateTime loginAt, LoginResult loginResult, String ipAddress, String userAgent) {
        this.userId = userId;
        this.loginAt = loginAt;
        this.loginResult = loginResult;
        this.ipAddress = ipAddress;
        this.userAgent = userAgent;
    }

    public static LoginLogEntity of(UUID userId, LoginResult result, String ipAddress, String userAgent) {
        return LoginLogEntity.builder()
                .userId(userId)
                .loginAt(LocalDateTime.now())
                .loginResult(result)
                .ipAddress(ipAddress)
                .userAgent(userAgent)
                .build();
    }
}
