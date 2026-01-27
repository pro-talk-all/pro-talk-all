package com.ssafy.ipv6.backend.user.dto.response;

import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class UserInfoResponseDto {

    private UUID userId;
    private String email;
    private String name;
    private String phoneNumber;
    private String birth;
    private float mannerTemp;
    private boolean isApproved;
    private CompanyDto company;
    private RankDto rank;

    public static UserInfoResponseDto from(UserEntity user) {
        return UserInfoResponseDto.builder()
            .userId(user.getUserId())
            .email(user.getEmail())
            .name(user.getName())
            .phoneNumber(user.getPhoneNumber())
            .birth(user.getBirth())
            .mannerTemp(user.getMannerTemp())
            .isApproved(user.getIsApproved())
            .company(CompanyDto.from(user.getCompany()))
            .rank(RankDto.from(user.getRank()))
            .build();
    }

    @Getter
    @Builder
    public static class CompanyDto {
        private UUID companyId;
        private String companyName;

        public static CompanyDto from(CompanyEntity company) {
            if (company == null) return null;
            return CompanyDto.builder()
                .companyId(company.getCompanyId())
                .companyName(company.getCompanyName())
                .build();
        }
    }

    @Getter
    @Builder
    public static class RankDto {
        private UUID rankId;
        private String rankName;
        private int level;

        public static RankDto from(RankEntity rank) {
            if (rank == null) return null;
            return RankDto.builder()
                .rankId(rank.getRankId())
                .rankName(rank.getRankName())
                .level(rank.getLevel())
                .build();
        }
    }
}
