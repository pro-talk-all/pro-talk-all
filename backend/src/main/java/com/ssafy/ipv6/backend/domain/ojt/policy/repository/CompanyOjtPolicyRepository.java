package com.ssafy.ipv6.backend.domain.ojt.policy.repository;

import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyOjtPolicyRepository extends JpaRepository<CompanyOjtPolicyEntity, UUID> {

    CompanyOjtPolicyEntity findByVersionAndCompanyId(String version, UUID companyId);
    List<CompanyOjtPolicyEntity> findByCompanyId(UUID companyId);
    Optional<CompanyOjtPolicyEntity> findByPolicyId(UUID policyId);
}
