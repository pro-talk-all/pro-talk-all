package com.ssafy.ipv6.backend.common.auth.dto.Request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SignUpRequestDto {

    @Pattern(regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$",
        message = "이메일 형식이 올바르지 않습니다.")
    @NotBlank(message = "이메일은 필수로 입력해야합니다.")
    private String email;

    @NotBlank(message = "비밀번호는 필수로 입력해야합니다.")
    private String password;

    @NotBlank(message = "이름은 필수로 입력해야합니다.")
    private String name;

    @NotBlank(message = "전화번호는 필수로 입력해야합니다.")
    private String phoneNumber;

    @NotBlank(message = "생년월일은 필수로 입력해야합니다.")
    private String birth;

    private String companyName;

    private String rankName;
}
