package com.ssafy.ipv6.backend.common.auth.dto;

import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.BIRTH_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.EMAIL_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.NAME_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.PASSWORD_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.PHONE_NUMBER_REQUIRED_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_PATTERN;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SignUpRequestDto {

  @Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE)
  @NotBlank(message = EMAIL_REQUIRED_MESSAGE)
  private String email;

  @NotBlank(message = PASSWORD_REQUIRED_MESSAGE)
  private String password;

  @NotBlank(message = NAME_REQUIRED_MESSAGE)
  private String name;

  @NotBlank(message = PHONE_NUMBER_REQUIRED_MESSAGE)
  private String phoneNumber;

  @NotBlank(message = BIRTH_REQUIRED_MESSAGE)
  private String birth;

  private String companyName;

  private String rankName;
}
