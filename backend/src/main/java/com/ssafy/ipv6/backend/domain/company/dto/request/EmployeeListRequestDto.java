package com.ssafy.ipv6.backend.domain.company.dto.request;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class EmployeeListRequestDto {

  @NotNull private UUID companyId;
}
