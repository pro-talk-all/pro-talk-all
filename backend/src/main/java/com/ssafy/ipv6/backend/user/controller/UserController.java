package com.ssafy.ipv6.backend.user.controller;

import com.ssafy.ipv6.backend.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.auth.dto.Request.PasswordAuthRequestDto;
import com.ssafy.ipv6.backend.dto.ResponseDto;
import com.ssafy.ipv6.backend.user.dto.request.UserUpdateRequestDto;
import com.ssafy.ipv6.backend.user.dto.response.UserInfoResponseDto;
import com.ssafy.ipv6.backend.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestBody;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Tag(name = "User", description = "유저 API")
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PutMapping("/")
    public ResponseEntity<ResponseDto<Void>> updateUser(
        @LoginUser String email,
        @Valid @RequestBody UserUpdateRequestDto request
    ) {
        userService.updateUser(email, request);

        return ResponseDto.success(HttpStatus.OK, "회원정보 수정이 성공적으로 처리되었습니다.", null);
    }

    @GetMapping("/")
    public ResponseEntity<UserInfoResponseDto> getUser(@LoginUser String email) {
        UserInfoResponseDto response =  userService.getUser(email);

        return ResponseEntity.ok().body(response);
    }

    @Operation(summary = "비밀번호 인증", description = "비밀번호를 입력해서 사용자 본인인증을 합니다.")
    @PostMapping("/verify-password")
    public ResponseEntity<ResponseDto<Void>> verifyPassword(
        @Valid @RequestBody PasswordAuthRequestDto request,
        @LoginUser LoginUserDto loginUser
    ) {
        userService.verifyPassword(request.getPassword(), loginUser);

        return ResponseDto.success(HttpStatus.OK, "비밀번호 인증에 성공했습니다.", null);
    }
}
