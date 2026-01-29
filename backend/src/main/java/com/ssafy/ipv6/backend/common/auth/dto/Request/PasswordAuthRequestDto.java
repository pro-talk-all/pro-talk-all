package com.ssafy.ipv6.backend.common.auth.dto.Request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class PasswordAuthRequestDto {

    @NotBlank(message = "비밀번호는 필수 입력 값입니다.")
    private String password;

}
