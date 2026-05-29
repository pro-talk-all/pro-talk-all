package com.ssafy.ipv6.backend.domain.admin.dto.request;

import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.BIRTH_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.COMPANY_ID_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.EMAIL_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.NAME_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.PASSWORD_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationMessages.PHONE_NUMBER_REQUIRED_FIELD_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_PATTERN;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.PHONE_NUMBER_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.PHONE_NUMBER_PATTERN;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class CreateCompanyAdminRequestDto {

  @NotBlank(message = EMAIL_REQUIRED_FIELD_MESSAGE)
  @Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE)
  private String email;

  @NotBlank(message = PASSWORD_REQUIRED_FIELD_MESSAGE)
  private String password;

  @NotBlank(message = NAME_REQUIRED_FIELD_MESSAGE)
  private String name;

  @NotBlank(message = PHONE_NUMBER_REQUIRED_FIELD_MESSAGE)
  @Pattern(regexp = PHONE_NUMBER_PATTERN, message = PHONE_NUMBER_MESSAGE)
  private String phoneNumber;

  @NotBlank(message = BIRTH_REQUIRED_FIELD_MESSAGE)
  private String birth;

  @NotNull(message = COMPANY_ID_REQUIRED_FIELD_MESSAGE)
  private UUID companyId;
}
