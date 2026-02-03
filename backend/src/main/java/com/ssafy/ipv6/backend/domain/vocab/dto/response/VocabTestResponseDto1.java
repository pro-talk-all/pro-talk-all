package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VocabTestResponseDto1 { // 노션에 쓰여있던 반환 방식인데 테스트 데이터가 아니라 보류
    private UUID vocabularyId;
    private Long totalCount;
    private List<ItemDto> items;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ItemDto {
        private String wordId; // 'word-1' 단어장 내부 번호
        private String word; // 단어
        private String meaning; // 뜻
    }
}
