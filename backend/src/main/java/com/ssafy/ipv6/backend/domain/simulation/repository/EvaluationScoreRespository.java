package com.ssafy.ipv6.backend.domain.simulation.repository;

import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface EvaluationScoreRespository extends JpaRepository<EvaluationScoreEntity, UUID> {


}
