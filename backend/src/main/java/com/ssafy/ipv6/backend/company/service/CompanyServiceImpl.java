package com.ssafy.ipv6.backend.company.service;

import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class CompanyServiceImpl implements CompanyService{

    private final CompanyRepository companyRepository;

    @Override
    public void registCompany(CompanyRegistRequestDto request, UUID createdBy) {

        if(companyRepository.findByCompanyName(request.getCompanyName()) != null){
            throw new CustomException(ErrorCode.DUPLICATE_COMPANY_NAME);
        }

        CompanyEntity companyEntity = CompanyEntity.create(request, createdBy);

        companyRepository.save(companyEntity);
    }
}
