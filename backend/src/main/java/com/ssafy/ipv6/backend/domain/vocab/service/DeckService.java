package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;

public interface DeckService {

    //서비스 관리자 또는 기업 관리자가 단어장 생성
    DeckCreateResponseDto createDeck(LoginUserDto loginUser, DeckCreateRequestDto request);

    //사용자에 해당하는 단어장 목록 조회
    DeckSearchListResponseDto searchMyDecks(LoginUserDto loginUser);
}
