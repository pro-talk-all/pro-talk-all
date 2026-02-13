package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class MyDeckCreateRequestDto {

  @NotNull(message = "단어장 선택은 필수입니다.")
  private UUID deckId;
}
