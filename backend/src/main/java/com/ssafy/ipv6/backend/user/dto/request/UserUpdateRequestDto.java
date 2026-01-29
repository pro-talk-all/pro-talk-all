package com.ssafy.ipv6.backend.user.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class UserUpdateRequestDto {

    @NotBlank(message = "이름은 빈 값일 수 없습니다.")
    private String name;

    @NotBlank(message = " 전화번호는 빈 값일 수 없습니다.")
    private String phoneNumber;

    private String companyName;

    private String rankName;
}
