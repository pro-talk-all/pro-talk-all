package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class DeckCreateRequestDto {
    @NotBlank(message = "단어장 이름은 필수입니다.")
    private String deckTitle;

    private Integer deckReqStudyCount; //기업 관리자 일 때 필수

    private List<Long> wordIds; //프론트에서 선택한 단어 ID 리스트
}
