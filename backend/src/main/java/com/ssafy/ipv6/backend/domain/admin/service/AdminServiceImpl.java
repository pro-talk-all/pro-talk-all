package com.ssafy.ipv6.backend.domain.admin.service;

import com.ssafy.ipv6.backend.domain.admin.dto.request.CreateCompanyAdminRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void createCompanyAdmin(LoginUserDto loginUser, CreateCompanyAdminRequestDto request) {

        if (loginUser.getRole() != UserRole.SERVICEADMIN) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new CustomException(ErrorCode.DUPLICATE_EMAIL);
        }

        CompanyEntity company = companyRepository.findByCompanyId(request.getCompanyId())
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        String encodedPassword = passwordEncoder.encode(request.getPassword());

        UserEntity companyAdmin = UserEntity.createCompanyAdmin(request, encodedPassword, company);

        userRepository.save(companyAdmin);
    }
}
