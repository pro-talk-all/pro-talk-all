package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserDeckSubscriptionRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserWordCardRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import java.sql.PreparedStatement;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class WordServiceImpl implements WordService {

    private final JdbcTemplate jdbcTemplate;

    private static final int BATCH_SIZE = 1000;

    private final WordRepository wordRepository;
    private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
    private final UserWordCardRepository userWordCardRepository;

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
     * @param subscriptionId 구독 ID
     * @return 해당 단어장의 단어 리스트
     */
    @Transactional(readOnly = true)
    public StudyWordListResponseDto getStudyWords(UUID userId, UUID subscriptionId) {

        UserDeckSubscriptionEntity subscription =
            userDeckSubscriptionRepository.findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(subscriptionId, userId)
                .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

        List<StudyWordResponseDto> words =
            userWordCardRepository.findStudyWordsBySubscription(subscriptionId);

        return StudyWordListResponseDto.of(words);
    }

    public void saveWordsFromKli(List<WordDto> wordDtos) {
        log.info("총 {} 건의 데이터 저장을 시작합니다.", wordDtos.size());
        long startTime = System.currentTimeMillis();

        for (int i = 0; i < wordDtos.size(); i += BATCH_SIZE) {
            List<WordDto> batchList = wordDtos.subList(
                i,
                Math.min(i + BATCH_SIZE, wordDtos.size())
            );
            batchInsert(batchList);
            log.debug("{} ~ {} 번째 데이터 저장 완료", i, i + batchList.size());

            long endTime = System.currentTimeMillis();
            log.info("저장 완료. 소요 시간: {}ms", (endTime - startTime));
        }
    }

    private void batchInsert(List<WordDto> batchList) {
        String sql = "INSERT INTO words (word, definition, type) VALUES (?, ?, ?)";

        jdbcTemplate.batchUpdate(sql,
            batchList,
            batchList.size(),
            (PreparedStatement ps, WordDto argument) -> {
                ps.setString(1, argument.word());
                ps.setString(2, argument.definition());
                ps.setString(3, argument.type());
            });
    }
}
