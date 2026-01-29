package com.ssafy.ipv6.backend.domain.admin.controller;

import com.ssafy.ipv6.backend.domain.admin.dto.request.CreateCompanyAdminRequestDto;
import com.ssafy.ipv6.backend.domain.admin.service.AdminService;
import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Admin", description = "시스템 관리자 API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final AdminService adminService;

    @Operation(summary = "기업 관리자 계정 생성", description = "시스템 관리자가 기업 관리자 계정을 생성합니다.")
    @PostMapping("/company-admins")
    public ResponseEntity<ResponseDto<Void>> createCompanyAdmin(
        @LoginUser LoginUserDto loginUser,
        @Valid @RequestBody CreateCompanyAdminRequestDto request
    ) {
        adminService.createCompanyAdmin(loginUser, request);

        return ResponseDto.success(HttpStatus.CREATED, "기업 관리자 계정이 성공적으로 생성되었습니다.", null);
    }
}
