package com.ssafy.ipv6.backend.domain.statistic.dto.request;

import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class StudyLogRequestDto {
  private UUID deckId;
  private Integer duration;
}
