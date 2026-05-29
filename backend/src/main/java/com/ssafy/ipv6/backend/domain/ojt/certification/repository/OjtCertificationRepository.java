package com.ssafy.ipv6.backend.domain.ojt.certification.repository;

import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OjtCertificationRepository extends JpaRepository<OjtCertificationEntity, UUID> {

  List<OjtCertificationEntity> findAllByUserId(UUID userId);

  boolean existsByUserId(UUID userId);
}
