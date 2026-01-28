package com.ssafy.ipv6.backend.company.service;

import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.company.dto.response.CompanyDetailResponseDto;
import com.ssafy.ipv6.backend.company.dto.response.CompanyListResponseDto;

import java.util.UUID;

public interface CompanyService {

    void registCompany(CompanyRegistRequestDto request);

    CompanyListResponseDto getCompanies();

    CompanyDetailResponseDto getCompanyDetail(UUID companyId);
}
