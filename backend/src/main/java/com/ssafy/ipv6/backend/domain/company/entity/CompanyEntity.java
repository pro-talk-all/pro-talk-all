package com.ssafy.ipv6.backend.domain.company.entity;


import com.ssafy.ipv6.backend.domain.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.util.UUID;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "companies")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyEntity extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID companyId;

    @Column(nullable = false, unique = true)
    private String companyName;

    @Column(nullable = false, unique = true)
    private String cultureFit;

    @Column(nullable = false)
    private String accessCode;

    public static CompanyEntity create(CompanyRegistRequestDto request) {
        CompanyEntity company = new CompanyEntity();
        company.companyName = request.getCompanyName();
        company.cultureFit = request.getCultureFit();
        company.accessCode = request.getAccessCode();
        return company;
    }
}
