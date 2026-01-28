package com.ssafy.ipv6.backend.vocab.service;

import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import com.ssafy.ipv6.backend.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.vocab.dto.response.DeckCreateResponseDto;

public interface DeckService {

    //서비스 관리자 또는 기업 관리자가 단어장 생성
    DeckCreateResponseDto createDeck(LoginUserDto loginUser, DeckCreateRequestDto request);

}
