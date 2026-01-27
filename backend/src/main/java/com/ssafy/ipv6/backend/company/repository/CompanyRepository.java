package com.ssafy.ipv6.backend.company.repository;


import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CompanyRepository extends JpaRepository<CompanyEntity, UUID> {
    Optional<CompanyEntity> findByCompanyName(String companyName);
}
