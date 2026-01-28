package com.ssafy.ipv6.backend.company.service;

import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@AllArgsConstructor
public class CompanyServiceImpl implements CompanyService{

    private final CompanyRepository companyRepository;

    @Override
    public void registCompany(CompanyRegistRequestDto request) {

        if(companyRepository.findByCompanyName(request.getCompanyName()).isPresent()){
            throw new CustomException(ErrorCode.DUPLICATE_COMPANY_NAME);
        }

        CompanyEntity companyEntity = CompanyEntity.create(request);

        companyRepository.save(companyEntity);
    }
}
