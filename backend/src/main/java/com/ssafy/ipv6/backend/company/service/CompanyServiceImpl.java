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
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;
    private final RankRepository rankRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public void registCompany(CompanyRegistRequestDto request) {

        if (companyRepository.findByCompanyName(request.getCompanyName()).isPresent()) {
            throw new CustomException(ErrorCode.DUPLICATE_COMPANY_NAME);
        }

        CompanyEntity companyEntity = CompanyEntity.create(request);

        companyRepository.save(companyEntity);
    }

    @Override
    public CompanyListResponseDto getCompanies() {

        List<CompanyEntity> companies = companyRepository.findAll();

        return CompanyListResponseDto.from(companies);
    }

    @Override
    public CompanyDetailResponseDto getCompanyDetail(UUID companyId) {

        CompanyEntity companyEntity = companyRepository.findByCompanyId(companyId)
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        List<RankEntity> ranks = rankRepository.findByCompany_CompanyId(companyId);

        int employeeCount = userRepository.countByCompany_CompanyId(companyId);

        return CompanyDetailResponseDto.from(companyEntity, ranks, employeeCount);
    }
}
