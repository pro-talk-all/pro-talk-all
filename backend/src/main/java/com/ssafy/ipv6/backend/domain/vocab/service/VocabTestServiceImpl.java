package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.VocabTestRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestSubmitResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestQuestionEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestRepository;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class VocabTestServiceImpl implements VocabTestService {

  private final VocabTestRepository vocabTestRepository;
  private final VocabTestDeckAccessResolver vocabTestDeckAccessResolver;
  private final VocabTestSubmissionProcessor vocabTestSubmissionProcessor;

  /*
  테스트 조회
  */
  @Override
  @Transactional(readOnly = true)
  public VocabTestResponseDto getTestList(UUID deckId, LoginUserDto user, Integer count) {
    DeckEntity deck = vocabTestDeckAccessResolver.resolveAccessibleDeck(deckId, user);
    List<Long> wordIdList = vocabTestDeckAccessResolver.getTestWordIds(deck, user);
    List<TestQuestionEntity> testData = vocabTestRepository.findByWord_WordIdIn(wordIdList);

    return VocabTestQuestionResponseFactory.from(testData, count);
  }

  /*
  테스트 결과를 시도 기록에 추가, 사용자 응답 추가
   */
  @Transactional
  @Override
  public VocabTestSubmitResponseDto submitTestResult(
      LoginUserDto user, UUID deckId, VocabTestRequestDto dto) {
    DeckEntity deck = vocabTestDeckAccessResolver.resolveAccessibleDeck(deckId, user);
    return vocabTestSubmissionProcessor.submit(user, deck, dto);
  }
}
