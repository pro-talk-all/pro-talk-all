package com.ssafy.ipv6.backend.domain.ojt.certification.repository;

import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OjtCertificationRepository extends JpaRepository<OjtCertificationEntity, UUID> {

    Optional<List<OjtCertificationEntity>> findAllByUserId(UUID userId);
    OjtCertificationEntity findByUserId(UUID userId);

}
