package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;

import java.util.List;
import java.util.UUID;

public interface WordService {

    //모든 단어 조회 (단어장 생성 전)
    List<WordSearchResponseDto> search(String keyword);

    //구독한 단어장의 모든 단어 조회
    StudyWordListResponseDto getStudyWords(UUID userId, UUID subscriptionId);

    // 언어 정보 나눔터 온용어에서 단어 수집
    void saveWordsEfficiently(List<WordDto> wordDtos);

    // 한국어 기초 사전에서 단어 수집
}
