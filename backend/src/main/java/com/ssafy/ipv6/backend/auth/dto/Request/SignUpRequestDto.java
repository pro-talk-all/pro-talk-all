package com.ssafy.ipv6.backend.auth.dto.Request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SignUpRequestDto {
    private String email;
    private String password;
    private String name;
    private String phoneNumber;
    private String birth;
    private String companyName;
    private String rankName;
}
