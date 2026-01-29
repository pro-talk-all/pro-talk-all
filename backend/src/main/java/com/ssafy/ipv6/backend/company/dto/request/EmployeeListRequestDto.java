package com.ssafy.ipv6.backend.company.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.UUID;

@Getter
@AllArgsConstructor
public class EmployeeListRequestDto {

    @NotNull
    private UUID companyId;

}
