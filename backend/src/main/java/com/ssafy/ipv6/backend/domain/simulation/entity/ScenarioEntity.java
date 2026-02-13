package com.ssafy.ipv6.backend.domain.simulation.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioCategory;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioChannel;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.util.List;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "simul_scenarios")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class ScenarioEntity extends BaseEntity {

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
  private ScenarioChannel channel; //  ENUM (MAIL / MESSENGER)

  @Column(columnDefinition = "TEXT", nullable = false)
  private String instruction;

  @OneToMany(mappedBy = "scenario", fetch = FetchType.LAZY)
  private List<ScenarioRequirementEntity> requirements;
}
