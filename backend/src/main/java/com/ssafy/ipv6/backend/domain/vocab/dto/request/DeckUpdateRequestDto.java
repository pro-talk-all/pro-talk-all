package com.ssafy.ipv6.backend.domain.vocab.dto.request;

import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Getter
@NoArgsConstructor
public class DeckUpdateRequestDto {

    private List<Long> wordIds;

}
