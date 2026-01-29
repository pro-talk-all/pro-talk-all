package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioCategory;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioChannel;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "simul_scenarios")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class ScenarioEntity {

    @Id
    @Column(columnDefinition = "BINARY(16)")
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID scenarioId;

    @Column(nullable = false, length = 100)
    private String title;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ScenarioCategory category; // ENUM (STUDENT / NEW_EMPLOYEE / COMPANY)

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ScenarioChannel channel;  //  ENUM (MAIL / MESSENGER)

    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false, columnDefinition = "BINARY(16)")
    private UUID createdBy;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    @Column(columnDefinition = "BINARY(16)")
    private UUID updatedBy;

    @OneToMany(mappedBy = "scenario", fetch = FetchType.LAZY)
    private List<ScenarioRequirementEntity> requirements;
}

