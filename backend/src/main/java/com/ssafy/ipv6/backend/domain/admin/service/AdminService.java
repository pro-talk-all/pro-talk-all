package com.ssafy.ipv6.backend.domain.admin.service;

import com.ssafy.ipv6.backend.domain.admin.dto.request.CreateCompanyAdminRequestDto;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;

public interface AdminService {

    void createCompanyAdmin(LoginUserDto loginUser, CreateCompanyAdminRequestDto request);
}
