package com.ssafy.ipv6.backend.vocab.service;

import com.ssafy.ipv6.backend.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.vocab.repository.WordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WordServiceImpl implements WordService {

    private final WordRepository wordRepository;

    @Transactional(readOnly = true)
    public List<WordSearchResponseDto> search(String keyword) {
        List<WordEntity> words;

        if(keyword == null || keyword.isBlank()) { //키워드가 없으면 전체 조회
            words = wordRepository.findAll();
        } else { //키워드가 있다면 검색 결과만 조회
            words = wordRepository.findByWordTermContaining(keyword);
        }

        return words.stream()
            .map(WordSearchResponseDto::fromEntity)
            .toList();
    }
}
