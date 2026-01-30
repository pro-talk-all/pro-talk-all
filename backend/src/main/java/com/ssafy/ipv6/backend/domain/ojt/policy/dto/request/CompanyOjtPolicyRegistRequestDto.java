package com.ssafy.ipv6.backend.domain.ojt.policy.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.sql.Date;

@Getter
@AllArgsConstructor
public class CompanyOjtPolicyRegistRequestDto {

    @NotBlank
    private Integer year;

    @NotBlank
    private String version;

    @NotBlank
    private Integer reqDecCount;

    @NotBlank
    private Integer reqSimulCount;

    @NotBlank
    private Integer minScore;

    @NotBlank
    private Date effectiveFrom;

    @NotBlank
    private Date effectiveTo;

}
