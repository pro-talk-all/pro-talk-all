package com.ssafy.ipv6.backend.domain.mail.dto;

import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.EMAIL_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.VERIFICATION_CODE_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_PATTERN;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class MailVerificationRequestDto {

  @Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE)
  @NotBlank(message = EMAIL_REQUIRED_MESSAGE)
  private String email;

  @NotBlank(message = VERIFICATION_CODE_REQUIRED_MESSAGE)
  private String verificationCode;
}
