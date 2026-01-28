package com.ssafy.ipv6.backend.company.controller;

import com.ssafy.ipv6.backend.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.company.dto.request.CompanyRegistRequestDto;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.service.CompanyService;
import com.ssafy.ipv6.backend.dto.ResponseDto;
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

import java.util.UUID;

@Tag(name = "Company", description = "기업 API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/companies")
public class CompanyController {

    private final CompanyService companyService;

    @Operation(summary = "기업 정보 등록", description = "기업 이름, 컬처핏, 기업인증 코드를 이용해 기업 정보를 등록합니다.")
    @PostMapping("/")
    public ResponseEntity<ResponseDto<Void>> registCompany(@Valid @RequestBody CompanyRegistRequestDto request, @LoginUser UUID createdBy) {

        companyService.registCompany(request, createdBy);

        return ResponseDto.success(HttpStatus.CREATED, "기업 정보 등록이 성공적으로 처리되었습니다.", null);
    }
}
