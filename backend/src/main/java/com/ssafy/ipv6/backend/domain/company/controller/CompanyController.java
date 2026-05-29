package com.ssafy.ipv6.backend.domain.company.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.request.AddEmployeeRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.request.CompanyRegisterRequestDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.CompanyListResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeDetailResponseDto;
import com.ssafy.ipv6.backend.domain.company.dto.response.EmployeeListResponseDto;
import com.ssafy.ipv6.backend.domain.company.service.CompanyService;
import com.ssafy.ipv6.backend.domain.rank.dto.request.CompanyRegisterRankRequestDto;
import com.ssafy.ipv6.backend.domain.rank.dto.response.CompanyRankListResponseDto;
import com.ssafy.ipv6.backend.domain.rank.service.RankService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Company", description = "기업 API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/companies")
public class CompanyController {

  private final CompanyService companyService;
  private final RankService rankService;

  @Operation(summary = "기업 정보 등록", description = "기업 이름, 컬처핏, 기업인증 코드를 이용해 기업 정보를 등록합니다.")
  @PostMapping("/")
  public ResponseEntity<ResponseDto<Void>> registerCompany(
      @Valid @RequestBody CompanyRegisterRequestDto request) {

    companyService.registerCompany(request);

    return ResponseDto.success(HttpStatus.CREATED, "기업 정보 등록이 성공적으로 처리되었습니다.");
  }

  @Operation(summary = "기업 전체 조회", description = "모든 기업의 정보를 조회합니다.")
  @GetMapping({"/", ""})
  public ResponseEntity<ResponseDto<CompanyListResponseDto>> getCompanies() {
    CompanyListResponseDto companies = companyService.getCompanies();
    return ResponseDto.success(HttpStatus.OK, "전체 기업 조회에 성공했습니다.", companies);
  }

  @Operation(summary = "기업 상세 조회", description = "기업 ID를 사용해 해당 기업의 정보를 조회합니다.")
  @GetMapping("/{companyId}")
  public ResponseEntity<ResponseDto<CompanyDetailResponseDto>> getCompanyDetail(
      @PathVariable UUID companyId) {
    CompanyDetailResponseDto companyDetail = companyService.getCompanyDetail(companyId);

    return ResponseDto.success(
        HttpStatus.OK, companyDetail.getCompanyName() + "에 대한 정보 조회에 성공했습니다.", companyDetail);
  }

  @Operation(summary = "기업 직원 전체 조회", description = "기업 ID를 사용해 해당 기업의 모든 직원정보를 조회합니다.")
  @GetMapping("/{companyId}/employees")
  public ResponseEntity<ResponseDto<EmployeeListResponseDto>> getEmployees(
      @LoginUser LoginUserDto loginUser, @PathVariable UUID companyId) {
    EmployeeListResponseDto employees = companyService.getEmployees(loginUser, companyId);

    return ResponseDto.success(HttpStatus.OK, "기업 직원들의 정보 조회에 성공했습니다.", employees);
  }

  @Operation(summary = "기업 직원 상세 조회", description = "직원 ID를 사용해 해당 직원의 상세 정보를 조회합니다.")
  @GetMapping("/{companyId}/employees/{userId}")
  public ResponseEntity<ResponseDto<EmployeeDetailResponseDto>> getEmployeeDetail(
      @LoginUser LoginUserDto loginUser, @PathVariable UUID companyId, @PathVariable UUID userId) {
    EmployeeDetailResponseDto employee =
        companyService.getEmployeeDetail(loginUser, companyId, userId);
    return ResponseDto.success(HttpStatus.OK, "직원 상세 정보 조회에 성공했습니다.", employee);
  }

  @Operation(summary = "기업 직급 등록", description = "기업 ID를 사용해 해당 기업의 직급 정보를 등록합니다.(기업 관리자만 호출 가능)")
  @PostMapping("/{companyId}")
  public ResponseEntity<ResponseDto<Void>> registerRank(
      @RequestBody CompanyRegisterRankRequestDto request,
      @LoginUser LoginUserDto loginUser,
      @PathVariable UUID companyId) {
    rankService.registerRank(request, loginUser, companyId);

    return ResponseDto.success(HttpStatus.CREATED, "기업 직급 정보 등록이 성공적으로 처리되었습니다.");
  }

  @Operation(summary = "기업 직급 조회", description = "기업 ID를 사용해 해당 기업의 직급 정보를 조회합니다.(기업 관리자만 호출 가능)")
  @GetMapping("/{companyId}/ranks")
  public ResponseEntity<ResponseDto<CompanyRankListResponseDto>> getRanks(
      @LoginUser LoginUserDto loginUser, @PathVariable UUID companyId) {
    CompanyRankListResponseDto ranks = rankService.getRanks(loginUser, companyId);

    return ResponseDto.success(HttpStatus.OK, "기업 직급 정보 조회가 성공적으로 처리되었습니다.", ranks);
  }

  @Operation(summary = "직원 추가", description = "기업 관리자가 직원을 추가합니다.")
  @PostMapping("/{companyId}/employees")
  public ResponseEntity<ResponseDto<Void>> addEmployee(
      @LoginUser LoginUserDto loginUser,
      @PathVariable UUID companyId,
      @Valid @RequestBody AddEmployeeRequestDto request) {
    companyService.addEmployee(loginUser, companyId, request);

    return ResponseDto.success(HttpStatus.CREATED, "직원 추가가 성공적으로 처리되었습니다.");
  }

  @Operation(summary = "직원 제거", description = "기업 관리자가 직원을 제거합니다. (퇴사 처리)")
  @DeleteMapping("/{companyId}/employees/{userId}")
  public ResponseEntity<ResponseDto<Void>> removeEmployee(
      @LoginUser LoginUserDto loginUser, @PathVariable UUID companyId, @PathVariable UUID userId) {
    companyService.removeEmployee(loginUser, companyId, userId);

    return ResponseDto.success(HttpStatus.OK, "직원 제거가 성공적으로 처리되었습니다.");
  }

  @Operation(summary = "컬쳐핏 조회", description = "기업 관리자가 자사의 컬쳐핏을 조회합니다.")
  @GetMapping("/culture-fit")
  public ResponseEntity<ResponseDto<String>> getCultureFit(@LoginUser LoginUserDto loginUser) {
    String cultureFit = companyService.getCultureFit(loginUser);
    return ResponseDto.success(HttpStatus.OK, "컬쳐핏 조회에 성공했습니다.", cultureFit);
  }

  @Operation(summary = "컬쳐핏 수정", description = "기업 관리자가 자사의 컬쳐핏을 수정합니다.")
  @PatchMapping("/culture-fit")
  public ResponseEntity<ResponseDto<Void>> updateCultureFit(
      @LoginUser LoginUserDto loginUser, @RequestBody String cultureFit) {
    companyService.updateCultureFit(loginUser, cultureFit);
    return ResponseDto.success(HttpStatus.OK, "컬쳐핏 수정이 성공적으로 처리되었습니다.");
  }
}
