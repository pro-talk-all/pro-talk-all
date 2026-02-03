package com.ssafy.ipv6.backend.domain.company.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.domain.company.dto.request.AddEmployeeRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyListResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeListResponseDto;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.rank.respository.RankRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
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
    private final AuthService authService;

    @Override
    @Transactional
    public void registCompany(CompanyRegistRequestDto request) {

        if (companyRepository.findByCompanyName(request.getCompanyName()).isPresent()) {
            throw new CustomException(ErrorCode.DUPLICATE_COMPANY_NAME);
        }

        CompanyEntity companyEntity = CompanyEntity.from(request);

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

    @Override
    public EmployeeListResponseDto getEmployees(LoginUserDto loginUser) {

        UUID companyId = loginUser.getCompanyId();

        authService.validateCompanyAdmin(loginUser, companyId);

        List<UserEntity> userEntities = userRepository.findAllByCompany_CompanyId(companyId);

        return EmployeeListResponseDto.from(userEntities);
    }

    @Override
    public EmployeeDetailResponseDto getEmployeeDetail(LoginUserDto loginUser, UUID userId) {
        // 1. 직원 조회
        UserEntity employee = userRepository.findByUserId(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 2. 권한 검증 (요청자와 대상자가 같은 회사 소속인지 확인)
        if (employee.getCompany() == null || !employee.getCompany().getCompanyId().equals(loginUser.getCompanyId())) {
            throw new CustomException(ErrorCode.USER_NOT_IN_COMPANY);
        }
        authService.validateCompanyAdmin(loginUser, employee.getCompany().getCompanyId());

        // 3. DTO로 변환하여 반환
        return EmployeeDetailResponseDto.from(employee);
    }

    @Override
    @Transactional
    public void addEmployee(LoginUserDto loginUser, UUID companyId, AddEmployeeRequestDto request) {

        authService.validateCompanyAdmin(loginUser, companyId);

        UserEntity user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if (user.getCompany() == null || !user.getCompany().getCompanyId().equals(companyId)) {
            throw new CustomException(ErrorCode.USER_NOT_IN_COMPANY);
        }

        if (user.getIsApproved()) {
            throw new CustomException(ErrorCode.USER_ALREADY_APPROVED);
        }

        user.approve();
    }

    @Override
    @Transactional
    public void removeEmployee(LoginUserDto loginUser, UUID companyId, UUID userId) {

        authService.validateCompanyAdmin(loginUser, companyId);

        UserEntity user = userRepository.findByUserId(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        if (user.getCompany() == null || !user.getCompany().getCompanyId().equals(companyId)) {
            throw new CustomException(ErrorCode.USER_NOT_IN_COMPANY);
        }

        user.removeFromCompany();

        userRepository.save(user);
    }

    @Override
    @Transactional
    public void updateCultureFit(LoginUserDto loginUser, String cultureFit) {
        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        CompanyEntity company = companyRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        company.updateCultureFit(cultureFit);
        companyRepository.save(company);
    }

    @Override
    public String getCultureFit(LoginUserDto loginUser) {
        UUID companyId = loginUser.getCompanyId();
        authService.validateCompanyAdmin(loginUser, companyId);

        CompanyEntity company = companyRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        return company.getCultureFit();
    }
}
