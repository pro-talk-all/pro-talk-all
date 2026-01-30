package com.ssafy.ipv6.backend.domain.ojt.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.dto.request.CompanyOjtPolicyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.dto.response.CompanyOjtPolicyListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.service.CompanyOjtPolicyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/ojt")
public class CompanyOjtPolicyController {

    private final CompanyOjtPolicyService companyOjtPolicyService;

    @GetMapping("/policy")
    public ResponseEntity<ResponseDto<CompanyOjtPolicyListResponseDto>> getCompanyOjtPolicy(
        @LoginUser LoginUserDto loginUser
    )
    {
        CompanyOjtPolicyListResponseDto response =  companyOjtPolicyService.getCompanyOjtPolicies(loginUser);

        return ResponseDto.success(HttpStatus.OK, "기업 OJT 정책 리스트 조회에 성공했습니다.", response);
    }

    @PostMapping("/policy")
    public ResponseEntity<ResponseDto<Void>> registCompanyOjtPolicy(
        @Valid @RequestBody CompanyOjtPolicyRegistRequestDto request,
        @LoginUser LoginUserDto loginUser
    ){
        companyOjtPolicyService.registCompanyOjtPolicy(request,loginUser);

        return ResponseDto.success(HttpStatus.CREATED, "기업의 OJT 정책이 추가되었습니다.", null);
    }
}
