package com.ssafy.ipv6.backend.domain.user.repository;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<UserEntity, UUID> {

    Optional<UserEntity> findByEmail(String email);

    boolean existsByEmail(String email);

    Optional<UserEntity> findByUserId(UUID uuid);

    @Query("SELECT u FROM UserEntity u LEFT JOIN FETCH u.company WHERE u.userId = :userId")
    Optional<UserEntity> findByUserIdWithCompany(@Param("userId") UUID userId);

    int countByCompany_CompanyId(UUID companyId);

    List<UserEntity> findAllByCompany_CompanyId(UUID companyId);
}
