package com.ssafy.ipv6.backend.domain.ojt.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.request.UserOjtCertificationRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.OjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.dto.response.UserOjtCertificationResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.certification.service.OjtCertificationService;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.request.CompanyOjtPolicyRegisterRequestDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.dto.response.CompanyOjtPolicyListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.policy.entity.CompanyOjtPolicyEntity;
import com.ssafy.ipv6.backend.domain.ojt.policy.service.CompanyOjtPolicyService;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.CompanyOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.dto.response.UserOjtProgressListResponseDto;
import com.ssafy.ipv6.backend.domain.ojt.progress.service.UserOjtProgressService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "OJT", description = "OJT API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/ojt")
public class OjtController {

  private final CompanyOjtPolicyService companyOjtPolicyService;
  private final UserOjtProgressService userOjtProgressService;
  private final OjtCertificationService ojtCertificationService;

  @Operation(summary = "기업 OJT 정책 조회", description = "기업 관리자는 정책 리스트를 조회할 수 있습니다.")
  @GetMapping("/policy")
  public ResponseEntity<ResponseDto<CompanyOjtPolicyListResponseDto>> getCompanyOjtPolicy(
      @LoginUser LoginUserDto loginUser) {
    CompanyOjtPolicyListResponseDto response =
        companyOjtPolicyService.getCompanyOjtPolicies(loginUser);

    return ResponseDto.success(HttpStatus.OK, "기업 OJT 정책 리스트 조회에 성공했습니다.", response);
  }

  @Operation(summary = "기업 OJT 특정 정책 조회", description = "기업 관리자는 policyId로 특정 OJT 정책을 조회할 수 있습니다.")
  @GetMapping("/policy/{policyId}")
  public ResponseEntity<ResponseDto<CompanyOjtPolicyEntity>> getCompanyOjtPolicyById(
      @LoginUser LoginUserDto loginUser, @PathVariable("policyId") String policyId) {
    CompanyOjtPolicyEntity response =
        companyOjtPolicyService.getCompanyOjtPolicyById(policyId, loginUser);

    return ResponseDto.success(HttpStatus.OK, "기업 OJT 특정 정책 조회에 성공했습니다.", response);
  }

  @Operation(summary = "기업 OJT 정책 등록", description = "기업 관리자는 OJT 정책을 등록할 수 있습니다.")
  @PostMapping("/policy")
  public ResponseEntity<ResponseDto<Void>> registerCompanyOjtPolicy(
      @Valid @RequestBody CompanyOjtPolicyRegisterRequestDto request,
      @LoginUser LoginUserDto loginUser) {
    companyOjtPolicyService.registerCompanyOjtPolicy(request, loginUser);

    return ResponseDto.success(HttpStatus.CREATED, "기업의 OJT 정책이 추가되었습니다.");
  }

  @Operation(
      summary = "기업 임직원 OJT 진행상황 리스트 조회",
      description = "기업 관리자는 회사 임직원들의 OJT 진행상태를 조회할 수 있습니다.")
  @GetMapping("/progress")
  public ResponseEntity<ResponseDto<CompanyOjtProgressListResponseDto>> getCompanyOjtProgressList(
      @LoginUser LoginUserDto loginUser) {
    CompanyOjtProgressListResponseDto response =
        userOjtProgressService.getCompanyOjtProgressList(loginUser);

    return ResponseDto.success(HttpStatus.OK, "기업 직원들의 OJT 진행상황 리스트 조회에 성공했습니다.", response);
  }

  @Operation(summary = "기업 임직원 OJT 진행상황 조회", description = "기업 관리자는 회사 임직원의 OJT 진행 상태를 조회할 수 있습니다.")
  @GetMapping("/progress/{userId}")
  public ResponseEntity<ResponseDto<UserOjtProgressListResponseDto>> getCompanyOjtProgress(
      @LoginUser LoginUserDto loginUser, @PathVariable("userId") UUID userId) {
    UserOjtProgressListResponseDto response =
        userOjtProgressService.getUserOjtProgressList(loginUser, userId);

    return ResponseDto.success(HttpStatus.OK, "해당 사용자의 OJT 진행상황 조회에 성공했습니다.", response);
  }

  @Operation(summary = "기업 OJT 인증서 조회", description = "사용자의 OJT 인증서들을 조회할 수 있습니다.")
  @GetMapping("/certification/{userId}")
  public ResponseEntity<ResponseDto<UserOjtCertificationResponseDto>> getUserOjtCertification(
      @LoginUser LoginUserDto loginUser, @PathVariable("userId") UUID userId) {
    UserOjtCertificationResponseDto response =
        ojtCertificationService.getUserOjtCertification(loginUser, userId);

    return ResponseDto.success(HttpStatus.OK, "해당 사용자의 OJT 인증서 조회에 성공했습니다.", response);
  }

  @Operation(summary = "기업 OJT 인증서 발급", description = "사용자에게 OJT 인증서를 발급할 수 있습니다.")
  @PostMapping("/certification/{userId}")
  public ResponseEntity<ResponseDto<OjtCertificationResponseDto>> issueUserOjtCertification(
      @PathVariable("userId") UUID userId,
      @Valid @RequestBody UserOjtCertificationRequestDto request,
      @LoginUser LoginUserDto loginUser) {
    OjtCertificationResponseDto response =
        ojtCertificationService.issueUserOjtCertification(userId, request, loginUser);

    return ResponseDto.success(HttpStatus.CREATED, "사용자가 해당 OJT를 수료했습니다.", response);
  }
}
