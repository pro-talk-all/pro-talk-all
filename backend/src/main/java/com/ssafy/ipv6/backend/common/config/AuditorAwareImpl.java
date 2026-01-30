package com.ssafy.ipv6.backend.common.config;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.Optional;
import java.util.UUID;

/*
 * BaseEntity를 사용하기 위한 컴포넌트
 *
 * @CreateAt과 @LastModifiedAt은 Spring Data JPA가 자동으로 넣어주지만,
 * @CreatedBy와 @LastModifiedBy는 누구인지 알려줘야 넣을 수 있음.
 *
 * HTTP 요청에서 userId를 가져와서 넣어주는 역할
 */
@Component
public class AuditorAwareImpl implements AuditorAware<UUID> {

    @Override
    public Optional<UUID> getCurrentAuditor() {

        // 1. 현재 HTTP 요청 정보 가져오기
        ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();

        if (attributes == null) {
            return Optional.empty();    // 요청이 없으면 빈 값
        }

        // 2. AuthInterceptor에서 저장한 userId 가져오기
        HttpServletRequest request = attributes.getRequest();
        String userId = (String) request.getAttribute("userId");

        if (userId == null) {
            return Optional.empty();
        }

        // 3. UUID로 변환해서 반환 (JPA가 이 값을 createdBy/updatedBy에 채움)
        return Optional.of(UUID.fromString(userId));
    }
}
