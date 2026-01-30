package com.ssafy.ipv6.backend.domain.simulation.repository;

import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SimulationScoreRepository extends JpaRepository<EvaluationScoreEntity, UUID> {
    List<EvaluationScoreEntity> findAllBySimulationAttempt_User_UserId(UUID useId);
}
