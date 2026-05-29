package com.ssafy.ipv6.backend.domain.company.dto.request;

import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.EMAIL_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_PATTERN;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class AddEmployeeRequestDto {

  @NotBlank(message = EMAIL_REQUIRED_FIELD_MESSAGE)
  @Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE)
  private String email;
}
