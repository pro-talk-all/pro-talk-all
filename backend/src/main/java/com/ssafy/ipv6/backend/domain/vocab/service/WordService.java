package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;

import java.util.List;

public interface WordService {

    //모든 단어 조회 (단어장 생성 전)
    List<WordSearchResponseDto> search(String keyword);
}
