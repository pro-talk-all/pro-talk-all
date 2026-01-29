package com.ssafy.ipv6.backend.domain.company.repository;


import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyRepository extends JpaRepository<CompanyEntity, UUID> {
    Optional<CompanyEntity> findByCompanyName(String companyName);
    Optional<CompanyEntity> findByCompanyId(UUID companyId);
}
