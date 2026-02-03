package com.ssafy.ipv6.backend.domain.vocab.dto.response;

import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class DeckSearchResponseDto {

    private UUID subscriptionId;
    private UUID deckId;
    private String deckTitle;
    private DeckType deckType;

    private String ownerName; //생성자
    private Integer deckReqStudyCount; //기업 필수 학습 개수
    private Integer correctCount; //테스트 정답 개수
    private Integer totalWordCount; //원본 단어장 단어 전체 개수
    private Integer myWordCount; //사용자 구독 단어장 단어 전체 개수
    private Boolean passed; //통과여부,
    private LocalDateTime createDate; //생성일

    private Integer myDeckVersion; //현재 단어장 버전
    private Boolean hasUpdate; //업데이트 존재 여부
}
