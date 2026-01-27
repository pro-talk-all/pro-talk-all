package com.ssafy.ipv6.backend.user.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UserUpdateRequestDto {

    private String name;
    private String phoneNumber;
    private String companyName;
    private String rankName;
}
