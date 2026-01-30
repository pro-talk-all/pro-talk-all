package com.ssafy.ipv6.backend.domain.ojt.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.request.CompanyOjtPolicyRegistRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.response.CompanyOjtPolicyListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.service.CompanyOjtPolicyService;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.CompanyOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.service.UserOjtProgressService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/ojt")
public class OjtController {

     private final CompanyOjtPolicyService companyOjtPolicyService;
     private final UserOjtProgressService userOjtProgressService; // 우선 주석 처리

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

    @GetMapping("/progress")
    public ResponseEntity<ResponseDto<CompanyOjtProgressListResponseDto>> getCompanyOjtProgressList(
        @LoginUser LoginUserDto loginUser
    ){
        CompanyOjtProgressListResponseDto response = userOjtProgressService.getCompanyOjtProgressList(loginUser);

        return ResponseDto.success(HttpStatus.OK, "기업 직원들의 OJT 진행상황 리스트 조회에 성공했습니다.", response);
    }

    @GetMapping("/progress/{userId}")
    public ResponseEntity<ResponseDto<UserOjtProgressResponseDto>> getCompanyOjtProgress(
        @LoginUser LoginUserDto loginUser,
        @PathVariable("userId") UUID userId
    ){
        UserOjtProgressResponseDto response = userOjtProgressService.getUserOjtProgress(loginUser,userId);

        return ResponseDto.success(HttpStatus.OK, "해당 사용자의 OJT 진행상황 조회에 성공했습니다.", response);
    }
}
