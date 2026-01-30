package com.ssafy.ipv6.backend.domain.ojt.policy.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.repository.CompanyOjtPolicyRepository;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.UUID;

@Getter
@Builder
public class CompanyOjtPolicyListResponseDto {

    private UUID companyId;
    private List<CompanyOjtPolicyEntity> policies;

    public static CompanyOjtPolicyListResponseDto from(UUID companyId, List<CompanyOjtPolicyEntity> policies) {
        return CompanyOjtPolicyListResponseDto.builder()
            .companyId(companyId)
            .policies(policies)
            .build();
    }
}
