package com.ssafy.ipv6.backend.domain.ojt.certification.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.stream.Collectors;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtCertificationResponseDto {

    List<OjtCertificationResponseDto> userCertifications;

    public static UserOjtCertificationResponseDto from(List<OjtCertificationEntity> ojtCertificationEntities, String companyName) {

        return UserOjtCertificationResponseDto.builder()
            .userCertifications(ojtCertificationEntities.stream()
                .map(entity -> OjtCertificationResponseDto.from(entity, companyName))
                .collect(Collectors.toList()))
            .build();
    }

}
