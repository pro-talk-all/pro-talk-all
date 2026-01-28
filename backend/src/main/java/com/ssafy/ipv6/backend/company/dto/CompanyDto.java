package com.ssafy.ipv6.backend.company.dto;

import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CompanyDto {

    private String companyName;

    public static CompanyDto from(CompanyEntity company) {
        if (company == null) return null;
        return CompanyDto.builder()
            .companyName(company.getCompanyName())
            .build();
    }
}
