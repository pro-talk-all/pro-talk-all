package com.ssafy.ipv6.backend.domain.ojt.certification.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "ojt_certification")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class OjtCertificationEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID certificationId;

  @Column(nullable = false)
  private Integer finalScore;

  @Column(nullable = false)
  private LocalDateTime issuedAt;

  @Column private UUID userId;

  @Column private UUID companyId;

  @Column private UUID policyId;

  @Builder
  private OjtCertificationEntity(
      UUID certificationId,
      Integer finalScore,
      LocalDateTime issuedAt,
      UUID userId,
      UUID companyId,
      UUID policyId) {
    this.certificationId = certificationId;
    this.finalScore = finalScore;
    this.issuedAt = issuedAt;
    this.userId = userId;
    this.companyId = companyId;
    this.policyId = policyId;
  }
}
