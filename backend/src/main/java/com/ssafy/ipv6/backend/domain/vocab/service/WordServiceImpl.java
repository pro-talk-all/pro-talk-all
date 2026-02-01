package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WordServiceImpl implements WordService {

    private final WordRepository wordRepository;

    /**
     * 모든 단어 조회 (단어장 생성 전)
     * @param keyword 검색할 단어
     * @return 단어 목록
     */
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

    /**
     * 구독한 단어장의 모든 단어 조회
     * @param userId 사용자 ID
     * @param deckId 단어장 ID
     * @return 해당 단어장의 단어 리스트
     */
    @Transactional(readOnly = true)
    public StudyWordListResponseDto getStudyWords(UUID userId, UUID deckId) {

        List<WordEntity> words = wordRepository.findStudyWords(userId, deckId);

        //deck 자체가 없거나 deck은 있지만 내가 구독하지 않았거나 비활성 상태
        if(words.isEmpty()) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        List<StudyWordResponseDto> responseWords = words.stream()
            .map(StudyWordResponseDto::fromEntity)
            .toList();

        return StudyWordListResponseDto.of(deckId, responseWords);
    }
}
