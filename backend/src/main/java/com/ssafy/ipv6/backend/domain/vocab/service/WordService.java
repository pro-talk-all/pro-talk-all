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
}
