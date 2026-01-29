package com.ssafy.ipv6.backend.domain.rank.respository;

import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RankRepository extends JpaRepository<RankEntity, UUID> {
    Optional<RankEntity> findByRankName(String rankName);
    Optional<RankEntity> findByCompany_CompanyNameAndRankName(String companyName, String rankName);
    Optional<RankEntity> findByCompany_CompanyIdAndRankName(UUID companyId, String rankName);
    List<RankEntity> findByCompany_CompanyId(UUID companyId);
}

