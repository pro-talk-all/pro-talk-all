package com.ssafy.ipv6.backend.domain.rank.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "ranks")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class RankEntity extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID rankId;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "company_id", nullable = false)
  private CompanyEntity company;

  @Column(nullable = false)
  private String rankName;

  @Column(nullable = false)
  private int level;

  @Builder(access = AccessLevel.PRIVATE)
  private RankEntity(CompanyEntity company, String rankName, int level) {
    this.company = company;
    this.rankName = rankName;
    this.level = level;
  }

  public static RankEntity from(CompanyEntity companyEntity, String rankName, int level) {
    return RankEntity.builder().rankName(rankName).level(level).company(companyEntity).build();
  }

  public static RankEntity create(CompanyEntity company, String rankName, int level) {
    RankEntity rank = new RankEntity();
    rank.company = company;
    rank.rankName = rankName;
    rank.level = level;
    return rank;
  }
}
