package com.ssafy.ipv6.backend.domain.ojt.progress.repository;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserOjtProgressRespository extends JpaRepository<UserOjtProgressEntity, UUID> {

    Optional<List<UserOjtProgressEntity>> findAllByCompanyId(UUID companyId);
    Optional<UserOjtProgressEntity> findByUserId(UUID userId);

    Optional<List<UserOjtProgressEntity>> findAllByUserId(UUID userId);

    Optional<UserOjtProgressEntity> findByUserIdAndIsActiveTrue(UUID userId);

    Optional<List<UserOjtProgressEntity>> findAllByCompanyIdAndIsActiveTrue(UUID companyId);

    boolean existsByUserIdAndPolicyId(UUID userId, UUID policyId);
}
