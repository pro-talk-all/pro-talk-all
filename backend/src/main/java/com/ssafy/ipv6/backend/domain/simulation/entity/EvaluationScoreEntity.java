package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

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
  @Builder.Default
  private Integer scoreComprehension = 0; // 이해력

  @Column(nullable = false)
  @Builder.Default
  private Integer scoreAccuracy = 0; // 정확도S

  @Column(nullable = false)
  @Builder.Default
  private Integer scoreEtiquette = 0; // 공적 매너

  @Column(nullable = false)
  @Builder.Default
  private Integer scoreExpression = 0; // 표현력

  @Column(nullable = false)
  @Builder.Default
  private Integer scoreClarity = 0; // 명확도

  // 시뮬레이션 시도 엔티티와의 연관 관계 (N:1)
  @OneToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "simul_attempt_id")
  private SimulationAttemptEntity simulationAttempt; // 시뮬레이션시도코드

  public static EvaluationScoreEntity from(
      SimulationAttemptEntity attempt, FeedbackResponseDto.EvaluationDetails evaluation) {
    return EvaluationScoreEntity.builder()
        .scoreComprehension(evaluation.getScoreComprehension())
        .scoreAccuracy(evaluation.getScoreAccuracy())
        .scoreEtiquette(evaluation.getScoreEtiquette())
        .scoreExpression(evaluation.getScoreExpression())
        .scoreClarity(evaluation.getScoreClarity())
        .simulationAttempt(attempt)
        .build();
  }
}
