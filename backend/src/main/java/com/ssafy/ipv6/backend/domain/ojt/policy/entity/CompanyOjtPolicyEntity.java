package com.ssafy.ipv6.backend.domain.ojt.policy.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.request.CompanyOjtPolicyRegistRequestDto;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.sql.Date;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "company_ojt_policy")
@Getter
@NoArgsConstructor
public class CompanyOjtPolicyEntity extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID policyId;

  @Column(nullable = false)
  private Integer year;

  @Column(nullable = false)
  private String version;

  @Column(nullable = false)
  private Integer reqDecCount;

  @Column(nullable = false)
  private Integer reqSimulCount;

  @Column(nullable = false)
  private Integer minScore;

  @Column(nullable = false)
  private Date effectiveFrom;

  @Column(nullable = false)
  private Date effectiveTo;

  @Column private boolean isActive;

  @Column private UUID companyId;

  @Builder(access = AccessLevel.PRIVATE)
  private CompanyOjtPolicyEntity(
      UUID policyId,
      Integer year,
      String version,
      Integer reqDecCount,
      Integer reqSimulCount,
      Integer minScore,
      Date effectiveFrom,
      Date effectiveTo,
      UUID companyId) {
    this.policyId = policyId;
    this.year = year;
    this.version = version;
    this.reqDecCount = reqDecCount;
    this.reqSimulCount = reqSimulCount;
    this.minScore = minScore;
    this.effectiveFrom = effectiveFrom;
    this.effectiveTo = effectiveTo;
    this.isActive = false;
    this.companyId = companyId;
  }

  public void activate() {
    this.isActive = true;
  }

  public void deactivate() {
    this.isActive = false;
  }

  public static CompanyOjtPolicyEntity fromCompanyOjtPolicyEntity(
      CompanyOjtPolicyRegistRequestDto request, UUID companyId) {
    return CompanyOjtPolicyEntity.builder()
        .year(request.getYear())
        .version(request.getVersion())
        .reqDecCount(request.getReqDecCount())
        .reqSimulCount(request.getReqSimulCount())
        .minScore(request.getMinScore())
        .effectiveFrom(request.getEffectiveFrom())
        .effectiveTo(request.getEffectiveTo())
        .companyId(companyId)
        .build();
  }
}
