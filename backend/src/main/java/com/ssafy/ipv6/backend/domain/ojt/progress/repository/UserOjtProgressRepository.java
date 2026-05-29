package com.ssafy.ipv6.backend.domain.ojt.progress.repository;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserOjtProgressRepository extends JpaRepository<UserOjtProgressEntity, UUID> {

  List<UserOjtProgressEntity> findAllByCompanyId(UUID companyId);

  Optional<UserOjtProgressEntity> findByUserId(UUID userId);

  List<UserOjtProgressEntity> findAllByUserId(UUID userId);

  Optional<UserOjtProgressEntity> findByUserIdAndIsActiveTrue(UUID userId);

  boolean existsByUserIdAndPolicyId(UUID userId, UUID policyId);
}
