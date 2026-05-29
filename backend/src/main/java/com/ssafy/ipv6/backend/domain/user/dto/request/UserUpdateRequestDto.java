package com.ssafy.ipv6.backend.domain.user.dto.request;

import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.PHONE_NUMBER_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.PHONE_NUMBER_PATTERN;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class UserUpdateRequestDto {

  @NotBlank private String name;

  @NotBlank
  @Pattern(regexp = PHONE_NUMBER_PATTERN, message = PHONE_NUMBER_MESSAGE)
  private String phoneNumber;

  private String password;
}
