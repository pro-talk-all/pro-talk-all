package com.ssafy.ipv6.backend.domain.company.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.company.dto.request.AddEmployeeRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyListResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeListResponseDto;

import java.util.UUID;

public interface CompanyService {

    CompanyListResponseDto getCompanies();
    CompanyDetailResponseDto getCompanyDetail(UUID companyId);
    EmployeeListResponseDto getEmployees(LoginUserDto loginUser);

    void registCompany(CompanyRegistRequestDto request);
    void addEmployee(LoginUserDto loginUser, UUID companyId, AddEmployeeRequestDto request);
    void removeEmployee(LoginUserDto loginUser, UUID companyId, UUID userId);
}
