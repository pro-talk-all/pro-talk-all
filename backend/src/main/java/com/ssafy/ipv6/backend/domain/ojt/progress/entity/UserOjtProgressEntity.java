package com.ssafy.ipv6.backend.domain.ojt.progress.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.OjtProgressStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.sql.Timestamp;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(
    name = "user_ojt_progress",
    uniqueConstraints = {@UniqueConstraint(columnNames = {"user_id", "policy_id"})})
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserOjtProgressEntity extends BaseEntity {

  @Id
  @Column(columnDefinition = "BINARY(16)")
  private UUID progressId;

  @Column(nullable = false)
  private Integer passDeckCount;

  @Column(nullable = false)
  private Integer simulCount;

  @Column(nullable = false)
  private Integer totalScore;

  @Column(nullable = false)
  @Enumerated(EnumType.STRING)
  private OjtProgressStatus status;

  @Column private Timestamp completedAt;

  @Column private boolean isActive;

  @Column private UUID userId;

  @Column private UUID companyId;

  @Column private UUID policyId;

  // == 비즈니스 로직 == //

  /**
   * 시뮬레이션 1회 완료 시, 진행도 업데이트
   *
   * @param newScore 새로운 시뮬레이션 점수
   */
  public void addSimulationResult(Integer newScore) {
    // 현재 평균과 카운트를 기반으로 새 평균 계산
    int currentSimulCount = this.simulCount != null ? this.simulCount : 0;
    int currentTotalScore = this.totalScore != null ? this.totalScore : 0;
    this.totalScore =
        (int)
            Math.round(
                ((double) (currentTotalScore * currentSimulCount) + newScore)
                    / (currentSimulCount + 1));
    this.simulCount = currentSimulCount + 1;
  }

  /** 단어장 테스트 1회 통과 시, 진행도 업데이트 */
  public void incrementPassDeckCount() {
    int currentPassDeckCount = this.passDeckCount != null ? this.passDeckCount : 0;
    this.passDeckCount = currentPassDeckCount + 1;
  }

  /**
   * 현재 진행도가 OJT 정책의 완료 조건을 만족하는지 확인
   *
   * @param policy 검사할 OJT 정책
   */
  public void checkForCompletion(CompanyOjtPolicyEntity policy) {
    if (this.status == OjtProgressStatus.COMPLETED) {
      return; // 이미 완료된 상태면 종료
    }

    boolean deckRequirementMet = this.passDeckCount >= policy.getReqDecCount();
    boolean simulRequirementMet = this.simulCount >= policy.getReqSimulCount();
    boolean scoreRequirementMet = this.totalScore >= policy.getMinScore();

    if (deckRequirementMet && simulRequirementMet && scoreRequirementMet) {
      this.status = OjtProgressStatus.COMPLETED;
      this.completedAt = new Timestamp(System.currentTimeMillis());
      this.isActive = false; // OJT 완료 후 비활성화
    }
  }
}
