package com.ssafy.ipv6.backend.company.entity;


import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.sql.Timestamp;
import java.util.UUID;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "companies")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID companyId;

    @Column(nullable = false, unique = true)
    private String companyName;

    @Column(nullable = false, unique = true)
    private String cultureFit;

    @CreatedBy
    @Column
    private UUID createdBy;

    @CreatedDate
    @Column(nullable = false, unique = true)
    private Timestamp createdDate;

    @LastModifiedBy
    @Column
    private UUID lastModifiedBy;

    @LastModifiedDate
    @Column(nullable = false)
    private Timestamp lastModifiedDate;

    @Column(nullable = false)
    private String accessCode;

    public static CompanyEntity create(CompanyRegistRequestDto request, UUID createdBy) {
        CompanyEntity company = new CompanyEntity();
        company.companyName = request.getCompanyName();
        company.cultureFit = request.getCultureFit();
        company.createdBy = createdBy;
        company.lastModifiedBy = createdBy;
        return company;
    }
}
