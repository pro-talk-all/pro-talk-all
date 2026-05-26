package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "simul_attempts")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
@Builder(toBuilder = true)
public class SimulationAttemptEntity {

  @Id
  @Column(columnDefinition = "BINARY(16)")
  @GeneratedValue(strategy = GenerationType.AUTO)
  private UUID simulAttemptId;

  @Column(columnDefinition = "TEXT")
  private String simulQuestion; // AI를 통해 나온 질문

  @Column(length = 255)
  private String userSubject; // 제목(메일전용)

  @Column(columnDefinition = "TEXT")
  private String userRecipients; // 받는 사람 직접 입력 (메일전용)

  @Column(columnDefinition = "TEXT")
  private String userCc; // 참조

  @Column(columnDefinition = "TEXT")
  private String userBcc; // 숨은참조

  @Column(length = 50)
  private String recipientRole; // 수신자

  @Column(length = 255)
  private String attachmentTitle; // 첨부파일제목

  @Column(nullable = false, columnDefinition = "TEXT")
  private String inputContent; // 본문 내용

  @CreatedDate
  @Column(updatable = false)
  private LocalDateTime createdAt; // 학습일, 생성일

  private Integer studyDuration; // 학습시간 (Timer 자료형 -> Integer 매핑)

  @Builder.Default
  @Column(columnDefinition = "TEXT")
  private String aiTotalContent = ""; // AI 총평 , 피드백 전체

  @Builder.Default private Integer score = 0; // 점수 (TINYINT -> Integer)

  // ------ 외래키 설정
  @ManyToOne
  @JoinColumn(name = "user_id", nullable = false)
  private UserEntity user;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "scenario_id", nullable = false)
  private ScenarioEntity scenario;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "company_id")
  private CompanyEntity company;

  public static SimulationAttemptEntity of(
      SimulationRequestDto dto, UserEntity user, ScenarioEntity scenario) {
    return SimulationAttemptEntity.builder()
        .simulQuestion(dto.getSimulQuestion())
        .userSubject(dto.getUserSubject())
        .userRecipients(
            dto.getUserRecipients() != null ? String.join(", ", dto.getUserRecipients()) : null)
        .userCc(
            dto.getUserCc() != null ? String.join(", ", dto.getUserCc()) : null) // List -> String
        .userBcc(dto.getUserBcc() != null ? String.join(", ", dto.getUserBcc()) : null)
        .recipientRole(dto.getRecipientRole())
        .attachmentTitle(dto.getAttachmentTitle())
        .inputContent(dto.getInputContent())
        .user(user)
        .scenario(scenario)
        .studyDuration(dto.getStudyDuration())
        .company(user.getCompany())
        .build();
  }

  public void updateAiFeedback(Integer score, String aiTotalContent) {
    this.score = score;
    this.aiTotalContent = aiTotalContent;
  }
}
