package com.ssafy.ipv6.backend.domain.user.dto.response;

import com.ssafy.ipv6.backend.domain.company.dto.CompanyDto;
import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Builder
public class UserInfoResponseDto {

    private UUID userId;
    private String name;
    private String phoneNumber;
    private String birth;
    private float mannerTemp;
    private LocalDateTime createdAt;
    private CompanyDto company;
    private RankDto rank;
    private String role;

    public static UserInfoResponseDto from(UserEntity user) {
        return UserInfoResponseDto.builder()
                .userId(user.getUserId())
                .name(user.getName())
                .phoneNumber(user.getPhoneNumber())
                .birth(user.getBirth())
                .mannerTemp(user.getMannerTemp())
                .createdAt(user.getCreatedAt())
                .company(CompanyDto.from(user.getCompany()))
                .rank(RankDto.from(user.getRank()))
                .role(user.getRole().name())
                .build();
    }
}
