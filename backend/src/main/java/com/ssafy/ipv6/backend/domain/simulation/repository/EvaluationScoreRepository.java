package com.ssafy.ipv6.backend.domain.simulation.repository;

import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EvaluationScoreRepository extends JpaRepository<EvaluationScoreEntity, UUID> {
  List<EvaluationScoreEntity> findAllBySimulationAttempt_User_UserId(UUID userId);
}
