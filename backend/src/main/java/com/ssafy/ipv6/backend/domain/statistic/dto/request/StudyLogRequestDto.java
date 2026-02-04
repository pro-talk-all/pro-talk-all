package com.ssafy.ipv6.backend.domain.statistic.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;
import java.util.UUID;

@Getter
@NoArgsConstructor
public class StudyLogRequestDto {
    private UUID deckId;
    private Integer duration;
}
