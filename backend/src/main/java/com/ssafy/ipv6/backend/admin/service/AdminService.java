package com.ssafy.ipv6.backend.admin.service;

import com.ssafy.ipv6.backend.admin.dto.request.CreateCompanyAdminRequestDto;
import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;

public interface AdminService {

    void createCompanyAdmin(LoginUserDto loginUser, CreateCompanyAdminRequestDto request);
}
