package com.ssafy.ipv6.backend.domain.rank.repository;

import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RankRepository extends JpaRepository<RankEntity, UUID> {
  Optional<RankEntity> findByCompany_CompanyNameAndRankName(String companyName, String rankName);

  List<RankEntity> findByCompany_CompanyId(UUID companyId);
}
