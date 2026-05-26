package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VocabTestResponseDto {
  //    private Long deckId; // 단어장 ID
  private Long totalCount; // 단어 개수
  private List<ItemDto> items; // 단어 테스트 정보

  @Getter
  @NoArgsConstructor
  @AllArgsConstructor
  @Builder
  public static class ItemDto { // 단어 테스트 정보
    private Long testQuestionId; // 테스트 ID
    private String testQuestion; // 문제 정의
    private String testQuestionContent; // 빈칸 문제
    private Integer correctAnswer; // 정답 번호
    private List<ChoiceDto> choices; // 선택지 정보
  }

  @Getter
  @Builder
  public static class ChoiceDto {
    private Integer testChoiceNum; // 선택지 번호 (1, 2, 3, 4)
    private String testChoiceContent; // 선택지 내용 (예: "지양")
  }
}
