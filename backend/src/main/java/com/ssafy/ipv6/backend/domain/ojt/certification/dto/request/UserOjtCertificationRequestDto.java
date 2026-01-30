package com.ssafy.ipv6.backend.domain.ojt.certification.dto.request;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.GeneratedValue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.boot.context.properties.bind.DefaultValue;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@AllArgsConstructor(access = AccessLevel.PROTECTED)
public class UserOjtCertificationRequestDto {

    @NotBlank(message = "사용자 id 값은 필수입니다.")
    private UUID userId;

    @NotBlank(message = "기업 id 값은 필수입니다.")
    private UUID companyId;

    @NotBlank(message = "정책 id 값은 필수입니다.")
    private UUID policyId;

    @NotNull(message = "최종점수는 필수입니다.")
    private Integer finalScore;

//    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime issuedAt;

}
