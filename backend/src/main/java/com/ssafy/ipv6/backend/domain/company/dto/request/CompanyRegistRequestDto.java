package com.ssafy.ipv6.backend.domain.company.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CompanyRegistRequestDto {

    @NotBlank
    private String companyName;

    @NotBlank
    private String cultureFit;

    @NotBlank
    private String accessCode;
}
