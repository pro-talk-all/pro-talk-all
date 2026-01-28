package com.ssafy.ipv6.backend.company.dto.request;

import com.ssafy.ipv6.backend.auth.annotation.LoginUser;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.UUID;

@Getter
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class CompanyDetailRequestDto {

    private UUID companyId;

}
