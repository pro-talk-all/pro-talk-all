package com.ssafy.ipv6.backend.domain.statistic.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyStudyLogResponseDto {
    private LocalDate date;
    private Integer count;
    private Integer correctVocabCount;
    private Integer simulationCount;
}
