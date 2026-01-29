package com.ssafy.ipv6.backend.common.auth.dto.Request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class LoginRequestDto {

    @Pattern(regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$",
             message = "이메일 형식이 올바르지 않습니다.")
    @NotBlank(message = "이메일은 필수로 입력해야합니다.")
    private String email;

    @NotBlank(message = "비밀번호는 필수로 입력해야합니다.")
    private String password;
}
