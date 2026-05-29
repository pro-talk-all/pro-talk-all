package com.ssafy.ipv6.backend.domain.ojt.certification.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import java.util.List;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtCertificationResponseDto {

  List<OjtCertificationResponseDto> certifications;

  public static UserOjtCertificationResponseDto from(
      List<OjtCertificationEntity> ojtCertificationEntities, String companyName) {

    return UserOjtCertificationResponseDto.builder()
        .certifications(
            ojtCertificationEntities.stream()
                .map(entity -> OjtCertificationResponseDto.from(entity, companyName))
                .toList())
        .build();
  }
}
