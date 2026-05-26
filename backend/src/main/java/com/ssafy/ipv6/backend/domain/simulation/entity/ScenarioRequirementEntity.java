package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.DeadlineType;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.DifficultyLevel;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "simul_scenario_requirements")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class ScenarioRequirementEntity extends BaseEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long requirementId;

  private boolean requireAttachment; // 첨부필수여부

  @Column(length = 255)
  private String attachmentTitle; // 첨부파일제목 (가이드)

  private Integer minAttachmentCount; // 최소첨부개수 (TINYINT)

  private boolean requireDeadline; // 기한필수여부

  @Enumerated(EnumType.STRING)
  private DeadlineType deadlineType; // 기한평가유형 (DATE, DATETIME, RELATIVE 날짜까지, 시간까지, 몇시간~며칠 이내까지)

  @Column(length = 255)
  private String deadlineDescription; // 기한설명

  private boolean requireRecipientRole; // 수신자직급필수여부

  private Integer minRecipientRank; // 최소수신자직급조건 (TINYINT)

  private boolean requireSubject; // 제목필수여부

  @Column(length = 255)
  private String subjectHint; // 제목가이드

  private boolean requireGreeting; // 인사말

  private boolean requireClosing; // 맺음말

  @Enumerated(EnumType.STRING)
  private DifficultyLevel difficultyLevel; // 난이도 (EASY, MEDIUM, HARD)

  //    @Enumerated(EnumType.STRING)
  private String targetMode; // 타겟 (ENUM)

  @Column(nullable = false)
  private boolean isValid; // 활성화여부

  // ---- 외래키
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(nullable = false)
  private ScenarioEntity scenario;
}
