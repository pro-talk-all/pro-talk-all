package com.ssafy.ipv6.backend.domain.simulation.entity;

import jakarta.persistence.Entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.GenericGenerator;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "evaluation_scores")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@EntityListeners(AuditingEntityListener.class)
public class EvaluationScoreEntity {

    @Id
    @Column(columnDefinition = "BINARY(16)")
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID evaluationId; // 평가코드

    @Column(nullable = false)
    private Integer comprehension; // 이해력

    @Column(nullable = false)
    private Integer accuracy; // 정확도

    @Column(nullable = false)
    private Integer publicManner; // 공적 매너

    @Column(nullable = false)
    private Integer expression; // 표현력

    @Column(nullable = false)
    private Integer clarity; // 명확도

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt; // 생성일

    // 시뮬레이션 시도 엔티티와의 연관 관계 (N:1)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "simul_attempt_id")
    private SimulationAttemptEntity simulationAttempt; // 시뮬레이션시도코드
}
