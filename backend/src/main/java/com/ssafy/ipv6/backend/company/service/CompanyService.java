package com.ssafy.ipv6.backend.company.service;

import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;

import java.util.UUID;

public interface CompanyService {

    void registCompany(CompanyRegistRequestDto request, UUID createdBy);
}
