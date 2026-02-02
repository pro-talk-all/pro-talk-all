package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestResponseDto;

import java.util.UUID;

public interface VocabTestService {
    // 단어장 테스트 데이터 조회 (전체/랜덤)
    VocabTestResponseDto getTestList(UUID deckId, LoginUserDto user, Integer count);
}
