package com.ssafy.ipv6.backend.domain.ojt.progress.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.OjtProgressStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.boot.context.properties.bind.DefaultValue;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.sql.Timestamp;
import java.util.UUID;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "user_ojt_progress")
@Getter
@NoArgsConstructor
public class UserOjtProgressEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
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

    @Column
    private Timestamp completedAt;

    @Column
    private boolean isActive;

    @Column
    private UUID userId;

    @Column
    private UUID companyId;

    @Column
    private UUID policyId;
}
