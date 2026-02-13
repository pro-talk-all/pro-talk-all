package com.ssafy.ipv6.backend.domain.company.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.company.dto.request.CompanyRegistRequestDto;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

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

  @Builder(access = AccessLevel.PRIVATE)
  private CompanyEntity(UUID companyId, String companyName, String cultureFit, String accessCode) {
    this.companyId = companyId;
    this.companyName = companyName;
    this.cultureFit = cultureFit;
    this.accessCode = accessCode;
  }

  public static CompanyEntity from(CompanyRegistRequestDto request) {
    return CompanyEntity.builder()
        .companyName(request.getCompanyName())
        .cultureFit(request.getCultureFit())
        .accessCode(request.getAccessCode())
        .build();
  }

  public static CompanyEntity create(CompanyRegistRequestDto request) {
    CompanyEntity company = new CompanyEntity();
    company.companyName = request.getCompanyName();
    company.cultureFit = request.getCultureFit();
    company.accessCode = request.getAccessCode();
    return company;
  }

  public void updateCultureFit(String cultureFit) {
    this.cultureFit = cultureFit;
  }
}
