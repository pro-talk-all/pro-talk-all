package com.ssafy.ipv6.backend.domain.statistic.repository;

import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LearningStatisticsRepository
    extends JpaRepository<LearningStatisticsEntity, UUID> {

  Optional<LearningStatisticsEntity> findByUserId(UUID userId);
}
