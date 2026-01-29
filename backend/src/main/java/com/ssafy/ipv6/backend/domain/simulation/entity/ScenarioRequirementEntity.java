package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.domain.simulation.entity.enums.DifficultyLevel;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "simul_scenario_requirements")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class ScenarioRequirementEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long requirementId;

    private boolean requireAttachment; // 첨부필수여부

    private Integer minAttachmentCount; // 최소첨부개수 (TINYINT)

    private boolean requireDeadline; // 기한필수여부

    //    @Enumerated(EnumType.STRING)
    private String deadlineType; // 기한평가유형 (DATE, DATETIME, RELATIVE 날짜까지, 시간까지, 몇시간~며칠 이내까지)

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

    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false, columnDefinition = "BINARY(16)")
    private UUID createdBy;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    @Column(columnDefinition = "BINARY(16)")
    private UUID updatedBy;

    // ---- 외래키
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(nullable = false)
    private ScenarioEntity scenario;
}
