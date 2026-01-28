package com.ssafy.ipv6.backend.company.service;

import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.company.dto.response.CompanyDetailResponseDto;
import com.ssafy.ipv6.backend.company.dto.response.CompanyListResponseDto;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import com.ssafy.ipv6.backend.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.rank.respository.RankRepository;
import com.ssafy.ipv6.backend.user.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@AllArgsConstructor
public class CompanyServiceImpl implements CompanyService{

    private final CompanyRepository companyRepository;
    private final RankRepository rankRepository;
    private final UserRepository userRepository;

    @Override
    public void registCompany(CompanyRegistRequestDto request) {

        if(companyRepository.findByCompanyName(request.getCompanyName()).isPresent()){
            throw new CustomException(ErrorCode.DUPLICATE_COMPANY_NAME);
        }

        CompanyEntity companyEntity = CompanyEntity.create(request);

        companyRepository.save(companyEntity);
    }

    @Override
    public CompanyListResponseDto getCompanies() {

        List<CompanyEntity> companies = companyRepository.findAll();

        CompanyListResponseDto response = CompanyListResponseDto.from(companies);

        return response;
    }

    @Override
    public CompanyDetailResponseDto getCompanyDetail(UUID companyId) {

        CompanyEntity companyEntity = companyRepository.findByCompanyId(companyId)
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        List<RankEntity> ranks = rankRepository.findByCompanyId(companyId);

        int employeeCount = userRepository.countByCompanyId(companyId);

        CompanyDetailResponseDto response = CompanyDetailResponseDto.from(companyEntity, ranks, employeeCount);
        return response;
    }
}
