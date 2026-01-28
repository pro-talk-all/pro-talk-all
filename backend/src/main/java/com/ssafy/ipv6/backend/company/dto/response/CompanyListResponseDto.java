package com.ssafy.ipv6.backend.company.dto.response;

import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.dto.ResponseDto;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyListResponseDto {
    private List<CompanyDto> companies;

    @Getter
    @Builder
    public static class CompanyDto {
        private UUID companyId;
        private String companyName;

        public static CompanyDto from(CompanyEntity company) {
            return CompanyDto.builder()
                .companyId(company.getCompanyId())
                .companyName(company.getCompanyName())
                .build();
        }
    }

    public static CompanyListResponseDto from(List<CompanyEntity> companies) {
        List<CompanyDto> dtos = companies.stream()
            .map(CompanyDto::from)
            .toList();

        return CompanyListResponseDto.builder()
            .companies(dtos)
            .build();
    }
}
