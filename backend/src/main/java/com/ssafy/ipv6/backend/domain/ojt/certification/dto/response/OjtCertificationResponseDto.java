package com.ssafy.ipv6.backend.domain.ojt.certification.dto.response;

import com.ssafy.ipv6.backend.domain.ojt.certification.entity.OjtCertificationEntity;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Builder
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class OjtCertificationResponseDto {

    private UUID certificationId;
    private Integer finalScore;
    private LocalDateTime issuedAt;
    private String companyName;

    public static OjtCertificationResponseDto from(OjtCertificationEntity entity, String companyName) {
        return  OjtCertificationResponseDto.builder()
            .certificationId(entity.getCertificationId())
            .finalScore(entity.getFinalScore())
            .issuedAt(entity.getIssuedAt())
            .companyName(companyName != null ? companyName : "개인")
            .build();
    }

}
