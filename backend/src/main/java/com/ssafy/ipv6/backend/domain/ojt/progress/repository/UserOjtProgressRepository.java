package com.ssafy.ipv6.backend.domain.ojt.progress.repository;

import com.ssafy.ipv6.backend.domain.ojt.progress.entity.UserOjtProgressEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface UserOjtProgressRepository extends JpaRepository<UserOjtProgressEntity, UUID> {
}
