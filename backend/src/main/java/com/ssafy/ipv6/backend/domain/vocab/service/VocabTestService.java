package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.VocabTestRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestSubmitResponseDto;

import java.util.UUID;

public interface VocabTestService {
    // 단어장 테스트 데이터 조회 (전체/랜덤)
    VocabTestResponseDto getTestList(UUID deckId, LoginUserDto user, Integer count);

    /*
        테스트 결과를 시도 기록에 추가하고 단어 시험 문제에 사용자 입력값 추가하여 업데이트
         */
    VocabTestSubmitResponseDto submitTestResult(LoginUserDto user, UUID deckId, VocabTestRequestDto dto);
}
