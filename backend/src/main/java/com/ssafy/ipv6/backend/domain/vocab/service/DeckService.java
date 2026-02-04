package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.AdminDeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckEditResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;

import java.util.UUID;

public interface DeckService {

    //서비스 관리자 또는 기업 관리자가 단어장 생성
    DeckCreateResponseDto createDeck(LoginUserDto loginUser, DeckCreateRequestDto request);

    //사용자에 해당하는 단어장 목록 조회
    DeckSearchListResponseDto searchAccessibleDecks(LoginUserDto loginUser);

    //사용자 단어장에 단어장 추가
    UUID subscribeDeck(UUID userId, MyDeckCreateRequestDto request);

    //사용자가 구독한 단어장 목록 조회
    DeckSearchListResponseDto searchSubscribedDecks(UUID userId);

    //구독한 단어장 구독 취소
    void unsubscribeDeck(UUID userId, UUID deckId);

    //구독한 단어장 수정 시 단어 목록 조회
    DeckEditResponseDto getDeckEditInfo(UUID subscription, UUID userId);

    //구독한 단어장 수정
    void updateDeckWords(UUID subscriptionId, UUID userId, DeckUpdateRequestDto request);

    //관리자가 단어장 수정 시 단어 목록 조회
    DeckEditResponseDto getAdminDeckEditInfo(UUID deckId);

    //관리자가 단어장 수정
    void updateAdminDeck(UUID deckId, AdminDeckUpdateRequestDto request);

    //구독한 단어장 조회 시 동기화
    boolean syncMyDeck(UUID userId, UUID subscriptionId);

    //관리자 단어장 목록 조회
    DeckSearchListResponseDto searchAdminDecks(LoginUserDto loginUser);

    //단어장의 단어 목록 조회
    WordSearchListResponseDto getWords(UUID deckId);
}
