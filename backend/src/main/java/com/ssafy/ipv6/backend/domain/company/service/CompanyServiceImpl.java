package com.ssafy.ipv6.backend.domain.company.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.dto.request.AddEmployeeRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.request.CompanyRegisterRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyListResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeListResponseDto;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.rank.repository.RankRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyServiceImpl implements CompanyService {

  private final CompanyRepository companyRepository;
  private final RankRepository rankRepository;
  private final UserRepository userRepository;
  private final CompanyAccessValidator companyAccessValidator;

  @Override
  @Transactional
  public void registerCompany(CompanyRegisterRequestDto request) {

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

    CompanyEntity companyEntity =
        companyRepository
            .findByCompanyId(companyId)
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

    List<RankEntity> ranks = rankRepository.findByCompany_CompanyId(companyId);

    int employeeCount = userRepository.countByCompany_CompanyId(companyId);

    return CompanyDetailResponseDto.from(companyEntity, ranks, employeeCount);
  }

  @Override
  public EmployeeListResponseDto getEmployees(LoginUserDto loginUser, UUID companyId) {
    companyAccessValidator.validateAdmin(loginUser, companyId);

    List<UserEntity> userEntities = userRepository.findAllByCompany_CompanyId(companyId);

    return EmployeeListResponseDto.from(userEntities);
  }

  @Override
  public EmployeeDetailResponseDto getEmployeeDetail(
      LoginUserDto loginUser, UUID companyId, UUID userId) {
    UserEntity employee = companyAccessValidator.getEmployeeInCompanyById(companyId, userId);
    companyAccessValidator.validateAdmin(loginUser, companyId);

    return EmployeeDetailResponseDto.from(employee);
  }

  @Override
  @Transactional
  public void addEmployee(LoginUserDto loginUser, UUID companyId, AddEmployeeRequestDto request) {

    companyAccessValidator.validateAdmin(loginUser, companyId);

    UserEntity user =
        companyAccessValidator.getEmployeeInCompanyByEmail(companyId, request.getEmail());

    if (user.getIsApproved()) {
      throw new CustomException(ErrorCode.USER_ALREADY_APPROVED);
    }

    user.approve();
  }

  @Override
  @Transactional
  public void removeEmployee(LoginUserDto loginUser, UUID companyId, UUID userId) {

    companyAccessValidator.validateAdmin(loginUser, companyId);

    UserEntity user = companyAccessValidator.getEmployeeInCompanyById(companyId, userId);

    user.removeFromCompany();

    userRepository.save(user);
  }

  @Override
  @Transactional
  public void updateCultureFit(LoginUserDto loginUser, String cultureFit) {
    UUID companyId = loginUser.getCompanyId();
    companyAccessValidator.validateAdmin(loginUser, companyId);

    CompanyEntity company =
        companyRepository
            .findByCompanyId(companyId)
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

    company.updateCultureFit(cultureFit);
    companyRepository.save(company);
  }

  @Override
  public String getCultureFit(LoginUserDto loginUser) {
    UUID companyId = loginUser.getCompanyId();
    companyAccessValidator.validateAdmin(loginUser, companyId);

    CompanyEntity company =
        companyRepository
            .findByCompanyId(companyId)
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

    return company.getCultureFit();
  }
}
