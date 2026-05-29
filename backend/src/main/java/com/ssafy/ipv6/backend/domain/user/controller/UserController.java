package com.ssafy.ipv6.backend.domain.user.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.dto.PasswordAuthRequestDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.user.dto.request.UserUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.user.dto.response.UserInfoResponseDto;
import com.ssafy.ipv6.backend.domain.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "User", description = "유저 API")
@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

  private final UserService userService;

  @Operation(summary = "회원정보 수정", description = "비밀번호 인증이 완료된 사용자가 회원정보를 수정합니다.")
  @PutMapping("/")
  public ResponseEntity<ResponseDto<Void>> updateUser(
      @LoginUser String email, @Valid @RequestBody UserUpdateRequestDto request) {
    userService.updateUser(email, request);

    return ResponseDto.success(HttpStatus.OK, "회원정보 수정이 성공적으로 처리되었습니다.");
  }

  @Operation(summary = "회원 조회", description = "로그인한 유저의 이메일을 사용하여 해당 유저의 정보를 가져옵니다.")
  @GetMapping("/")
  public ResponseEntity<ResponseDto<UserInfoResponseDto>> getUser(@LoginUser String email) {
    UserInfoResponseDto response = userService.getUser(email);

    return ResponseDto.success(HttpStatus.OK, "회원 조회에 성공했습니다.", response);
  }

  @Operation(summary = "비밀번호 인증", description = "비밀번호를 입력해서 사용자 본인인증을 합니다.")
  @PostMapping("/verify-password")
  public ResponseEntity<ResponseDto<Void>> verifyPassword(
      @Valid @RequestBody PasswordAuthRequestDto request, @LoginUser LoginUserDto loginUser) {
    userService.verifyPassword(request.getPassword(), loginUser);

    return ResponseDto.success(HttpStatus.OK, "비밀번호 인증에 성공했습니다.");
  }
}
