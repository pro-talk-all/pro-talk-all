package com.ssafy.ipv6.backend.rank.respository;

import com.ssafy.ipv6.backend.rank.entity.RankEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface RankRepository extends JpaRepository<RankEntity, UUID> {
    Optional<RankEntity> findByRankName(String rankName);
    Optional<RankEntity> findByCompany_CompanyNameAndRankName(String companyName, String rankName);
}

