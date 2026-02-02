package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import jakarta.persistence.Entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.util.UUID;

@Entity
@Table(name = "evaluation_scores")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@EntityListeners(AuditingEntityListener.class)
public class EvaluationScoreEntity extends BaseEntity {

    @Id
    @Column(columnDefinition = "BINARY(16)")
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID evaluationId; // 평가코드

    @Column(nullable = false)
    private Integer scoreComprehension = 0; // 이해력

    @Column(nullable = false)
    private Integer scoreAccuracy = 0; // 정확도S

    @Column(nullable = false)
    private Integer scoreEtiquette = 0; // 공적 매너

    @Column(nullable = false)
    private Integer scoreExpression = 0; // 표현력

    @Column(nullable = false)
    private Integer scoreClarity = 0; // 명확도

    // 시뮬레이션 시도 엔티티와의 연관 관계 (N:1)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "simul_attempt_id")
    private SimulationAttemptEntity simulationAttempt; // 시뮬레이션시도코드
}
