package com.ssafy.ipv6.backend.common.auth.repository;

import com.ssafy.ipv6.backend.common.auth.entity.LoginLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface LoginLogRepository extends JpaRepository<LoginLogEntity, UUID> {
}
