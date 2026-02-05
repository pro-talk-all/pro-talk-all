package com.ssafy.ipv6.backend.domain.ojt.policy.repository;

import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.sql.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyOjtPolicyRepository extends JpaRepository<CompanyOjtPolicyEntity, UUID> {

    CompanyOjtPolicyEntity findByVersionAndCompanyId(String version, UUID companyId);
    Optional<CompanyOjtPolicyEntity> findByVersionAndCompanyIdAndYear(String version, UUID companyId, Integer year);
    List<CompanyOjtPolicyEntity> findByCompanyId(UUID companyId);
    Optional<CompanyOjtPolicyEntity> findByPolicyId(UUID policyId);

    @Query("SELECT p FROM CompanyOjtPolicyEntity p WHERE p.companyId = :companyId AND :date BETWEEN p.effectiveFrom AND p.effectiveTo")
    Optional<CompanyOjtPolicyEntity> findActivePolicyByDate(@Param("companyId") UUID companyId, @Param("date") Date date);
}
