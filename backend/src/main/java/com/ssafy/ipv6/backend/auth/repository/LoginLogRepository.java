package com.ssafy.ipv6.backend.auth.repository;

import com.ssafy.ipv6.backend.auth.entity.LoginLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface LoginLogRepository extends JpaRepository<LoginLogEntity, UUID> {
}
