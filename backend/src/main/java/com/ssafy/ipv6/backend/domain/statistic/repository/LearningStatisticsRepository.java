package com.ssafy.ipv6.backend.domain.statistic.repository;

import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface LearningStatisticsRepository extends JpaRepository<LearningStatisticsEntity, UUID> {

    Optional<LearningStatisticsEntity> findByUserId(UUID userId);
}
