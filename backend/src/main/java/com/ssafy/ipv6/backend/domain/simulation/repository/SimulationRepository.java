package com.ssafy.ipv6.backend.domain.simulation.repository;

import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SimulationRepository extends JpaRepository<SimulationAttemptEntity, UUID> {
    // userId 의 시뮬레이션 결과 조회 최신순 정렬
    // SimulationRepository.java
    @EntityGraph(attributePaths = {"scenario"}) // scenario를 Join하여 한 번에 조회
    List<SimulationAttemptEntity> findByUser_UserIdOrderByStudiedAtDesc(UUID userId);
}
