package com.ssafy.ipv6.backend.domain.ojt.policy.dto.request;

import jakarta.validation.constraints.NotNull;
import java.sql.Date;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@AllArgsConstructor
@NoArgsConstructor
public class CompanyOjtPolicyRegisterRequestDto {

  @NotNull private Integer year;

  @NotNull private String version;

  @NotNull private Integer reqDecCount;

  @NotNull private Integer reqSimulCount;

  @NotNull private Integer minScore;

  @NotNull private Date effectiveFrom;

  @NotNull private Date effectiveTo;
}
