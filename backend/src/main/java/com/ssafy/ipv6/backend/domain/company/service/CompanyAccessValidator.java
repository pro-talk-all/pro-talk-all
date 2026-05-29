package com.ssafy.ipv6.backend.domain.company.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CompanyAccessValidator {

  private final AuthService authService;
  private final UserRepository userRepository;

  public void validateAdmin(LoginUserDto loginUser, UUID companyId) {
    authService.validateCompanyAdmin(loginUser, companyId);
  }

  public UserEntity getEmployeeInCompanyById(UUID companyId, UUID userId) {
    UserEntity employee =
        userRepository
            .findByUserId(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

    validateEmployeeInCompany(employee, companyId);
    return employee;
  }

  public UserEntity getEmployeeInCompanyByEmail(UUID companyId, String email) {
    UserEntity employee =
        userRepository
            .findByEmail(email)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

    validateEmployeeInCompany(employee, companyId);
    return employee;
  }

  private void validateEmployeeInCompany(UserEntity employee, UUID companyId) {
    if (employee.getCompany() == null || !employee.getCompany().getCompanyId().equals(companyId)) {
      throw new CustomException(ErrorCode.USER_NOT_IN_COMPANY);
    }
  }
}
