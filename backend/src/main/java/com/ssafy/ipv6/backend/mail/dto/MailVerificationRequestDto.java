package com.ssafy.ipv6.backend.mail.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class MailVerificationRequestDto {

    private String email;
    private String verificationCode;
}
