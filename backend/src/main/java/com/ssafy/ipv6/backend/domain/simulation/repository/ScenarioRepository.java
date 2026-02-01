package com.ssafy.ipv6.backend.domain.simulation.repository;

import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ScenarioRepository extends JpaRepository<ScenarioEntity, UUID> {

    // 시나리오와 점수를 함께 가져오기 위한 인터페이스
    interface ScenarioProjection {
        ScenarioEntity getScenario();
        Integer getScore();
    }

    // 조건에 맞는 시나리오 조회 (조건이 없을 수도 있음)
    @Query("SELECT s AS scenario, " +
            "(SELECT MAX(a.score) FROM SimulationAttemptEntity a " +
            " WHERE a.scenario = s AND a.user.userId = :userId) AS score " +
            "FROM ScenarioEntity s " +
            "WHERE (:#{#dto.category} IS NULL OR s.category = :#{#dto.category}) " +
            "AND (:#{#dto.channel} IS NULL OR s.channel = :#{#dto.channel}) " +
            "AND (:#{#dto.difficultyLevel} IS NULL OR EXISTS (" +
            "    SELECT 1 FROM ScenarioRequirementEntity r " +
            "    WHERE r.scenario = s AND r.difficultyLevel = :#{#dto.difficultyLevel}))")
    List<ScenarioProjection> searchScenarios(@Param("userId") UUID userId, @Param("dto") ScenarioRequestDto dto);

}
