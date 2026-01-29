package com.ssafy.ipv6.backend.domain.rank.entity;

import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.UUID;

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

    public static RankEntity create(CompanyEntity company, String rankName, int level) {
        RankEntity rank = new RankEntity();
        rank.company = company;
        rank.rankName = rankName;
        rank.level = level;
        return rank;
    }
}
