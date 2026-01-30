package com.ssafy.ipv6.backend.domain.company.dto.response;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class EmployeeDetailResponseDto {
    private final UUID userId;
    private final String email;
    private final String name;
    private final String phoneNumber;
    private final String birth;
    private final float mannerTemp;
    private final Boolean isApproved;
    private final String companyName;
    private final String rankName;
    private final UserRole role;

    public static EmployeeDetailResponseDto from(UserEntity user) {
        return EmployeeDetailResponseDto.builder()
                .userId(user.getUserId())
                .email(user.getEmail())
                .name(user.getName())
                .phoneNumber(user.getPhoneNumber())
                .birth(user.getBirth())
                .mannerTemp(user.getMannerTemp())
                .isApproved(user.getIsApproved())
                .companyName(user.getCompany() != null ? user.getCompany().getCompanyName() : null)
                .rankName(user.getRank() != null ? user.getRank().getRankName() : null)
                .role(user.getRole())
                .build();
    }
}
