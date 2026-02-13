package com.ssafy.ipv6.backend.domain.company.dto;

import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CompanyDto {

  private UUID companyId;
  private String companyName;

  public static CompanyDto from(CompanyEntity company) {
    if (company == null) return null;
    return CompanyDto.builder()
        .companyId(company.getCompanyId())
        .companyName(company.getCompanyName())
        .build();
  }
}
