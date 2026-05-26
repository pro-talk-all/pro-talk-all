package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.ojt.progress.service.UserOjtProgressService;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.VocabTestRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestSubmitResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckWordMapEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestQuestionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestUserAnswerEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckWordMapRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserDeckSubscriptionRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.UserWordCardRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestAttemptRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestUserAnswerRepository;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class VocabTestServiceImpl implements VocabTestService {

  private final DeckRepository deckRepository;
  private final DeckWordMapRepository deckWordMapRepository;
  private final VocabTestRepository vocabTestRepository;
  private final CompanyRepository companyRepository;
  private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
  private final UserWordCardRepository userWordCardRepository;
  private final VocabTestAttemptRepository vocabTestAttemptRepository;
  private final UserRepository userRepository;
  private final VocabTestUserAnswerRepository vocabTestUserAnswerRepository;
  private final LearningStatisticsService learningStatisticsService;
  private final UserOjtProgressService userOjtProgressService;

  /*
  테스트 조회
  */
  @Override
  @Transactional(readOnly = true)
  public VocabTestResponseDto getTestList(UUID deckId, LoginUserDto user, Integer count) {
    // 단어장, 회사 유효성 검사 (404)
    DeckEntity deck = checkDeckValidation(deckId, user.getCompanyId());
    // deckId, companyId 유효성 검사, 구독 여부 검사, 권한 없음 (403)
    checkAccessAuthority(deck, user);

    // 해당 단어장의 단어 리스트 조회
    List<Long> wordIdList;
    if (deck.getDeckType() == DeckType.PRIVATE) {
      UserDeckSubscriptionEntity subscription =
          userDeckSubscriptionRepository
              .findByUser_UserIdAndDeck_DeckId(user.getUserId(), deckId)
              .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

      wordIdList =
          userWordCardRepository
              .findActiveWordIdsBySubscription(subscription.getSubscriptionId())
              .stream()
              .toList();
    } else {
      List<DeckWordMapEntity> deckWordMaps = deckWordMapRepository.findAllByDeck_DeckId(deckId);

      wordIdList = deckWordMaps.stream().map(word -> word.getWord().getWordId()).toList();
    }

    // 조회를 위해 단어 ID만 담은 리스트 생성
    // 해당 단어 ID로 단어 테스트 문제를 조회 (test 정보, 문항, 선택지 등)
    List<TestQuestionEntity> testData = vocabTestRepository.findByWord_WordIdIn(wordIdList);

    // count 가 있으면 랜덤 추출, 없으면 전체 반환
    List<TestQuestionEntity> finalData = processRandomSelection(testData, count);

    // 응답 형식에 맞게 담아줌
    List<VocabTestResponseDto.ItemDto> items =
        finalData.stream()
            .map(
                entity ->
                    VocabTestResponseDto.ItemDto.builder()
                        .testQuestionId(entity.getTestQuestionId())
                        .testQuestion(entity.getTestQuestion())
                        .testQuestionContent(entity.getTestQuestionContent())
                        .correctAnswer(entity.getCorrectAnswer())
                        .choices(
                            entity.getChoices().stream()
                                .map(
                                    choiceEntity ->
                                        VocabTestResponseDto.ChoiceDto.builder()
                                            .testChoiceNum(choiceEntity.getTestChoiceNum())
                                            .testChoiceContent(choiceEntity.getTestChoiceContent())
                                            .build())
                                .toList())
                        .build())
            .toList();

    return VocabTestResponseDto.builder().totalCount((long) (testData.size())).items(items).build();
  }

  /*
   * 리스트를 섞고 원하는 개수만큼 자르는 로직
   */
  private List<TestQuestionEntity> processRandomSelection(
      List<TestQuestionEntity> data, Integer count) {
    // 카운트 값 검사
    if (count == null || count <= 0) return data;

    // 복사해서 섞어줌
    List<TestQuestionEntity> shuffled = new ArrayList<>(data);
    Collections.shuffle(shuffled);
    // 오류나지 않게 범위 설정 후 리스트의 일부만 잘라 반환
    return shuffled.subList(0, Math.min(count, shuffled.size()));
  }

  /*
  테스트 결과를 시도 기록에 추가, 사용자 응답 추가
   */
  @Transactional
  @Override
  public VocabTestSubmitResponseDto submitTestResult(
      LoginUserDto user, UUID deckId, VocabTestRequestDto dto) {
    // 유효성 검사
    DeckEntity deck = checkDeckValidation(deckId, user.getCompanyId());
    checkAccessAuthority(deck, user);

    // 테스트 시도 레코드 생성 (테스트 문제 entity 에 필요)
    UserEntity userEntity =
        userRepository
            .findByUserId(user.getUserId())
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

    // 단어장 통과 기준 조회
    int deckReqStudyCountValue =
        (deck.getDeckReqStudyCount() != null) ? deck.getDeckReqStudyCount().intValue() : 0;
    boolean isPassed = deckReqStudyCountValue <= dto.getCorrectCount();

    // 시도 기록 생성
    TestAttemptEntity entity =
        TestAttemptEntity.builder()
            .user(userEntity)
            .deck(deck)
            .correctCount(dto.getCorrectCount())
            .isPassed(isPassed)
            .build();

    // 테스트 시도 기록 등록
    TestAttemptEntity after = vocabTestAttemptRepository.save(entity);

    // 사용자 응답 추가
    List<TestUserAnswerEntity> answerEntities =
        dto.getUserAnswers().stream()
            .map(
                answer -> {
                  TestQuestionEntity question =
                      vocabTestRepository.getReferenceById(answer.getTestQuestionId());
                  boolean isCorrect =
                      Objects.equals(answer.getUserAnswer(), question.getCorrectAnswer());

                  return TestUserAnswerEntity.builder()
                      .testUserAnswer(answer.getUserAnswer())
                      .testAttempt(after)
                      .testQuestion(question)
                      .isCorrect(isCorrect)
                      .build();
                })
            .toList();

    // 테스트 응답 기록 한번에 저장
    List<TestUserAnswerEntity> savedEntities =
        vocabTestUserAnswerRepository.saveAll(answerEntities);
    // 틀린 단어 리스트 추출
    List<VocabTestSubmitResponseDto.WrongVocabDto> wrongVocabs =
        savedEntities.stream()
            .filter(answer -> !answer.isCorrect()) // 틀린 것만 필터링
            .map(
                answer -> {
                  WordEntity w = answer.getTestQuestion().getWord();
                  return VocabTestSubmitResponseDto.WrongVocabDto.builder()
                      .word(w.getWordTerm())
                      .meaning(w.getWordDescription())
                      .build();
                })
            .toList();

    // 일일 학습 통계 업데이트
    learningStatisticsService.updateDailyCorrectCount(user.getUserId(), after.getCorrectCount());

    // OJT 진행 상태 업데이트
    userOjtProgressService.updateProgressAfterVocabTest(user.getUserId(), isPassed);

    return VocabTestSubmitResponseDto.builder()
        .correctCount(after.getCorrectCount())
        .totalCount(after.getDeck().getWordsCount())
        .wrongVocabs(wrongVocabs)
        .build();
  }

  /*
  유효성 검사 공통 로직
   */

  // Deck ID 유효성 검사
  public DeckEntity checkDeckValidation(UUID deckId, UUID companyId) {
    // 회사는 있을 때만 검사
    if (companyId != null) {
      companyRepository
          .findByCompanyId(companyId)
          .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));
    }

    // 단어장 검사
    return deckRepository
        .findById(deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));
  }

  // 접근 권한 검사
  public void checkAccessAuthority(DeckEntity deck, LoginUserDto user) {
    String role = user.getRole().name();
    // 관리자는 패스
    if ("SERVICEADMIN".equals(role) || "COMPANYADMIN".equals(role)) {
      return;
    }
    String deckType = deck.getDeckType().name();
    // deckId, companyId 유효성 검사, 권한 없음 403
    if (deckType.equals("SHARED")) { // 기업 단어장, ownerCompanyId 필수
      if (deck.getOwnerCompanyId() == null
          || !user.getCompanyId().equals(deck.getOwnerCompanyId())) {
        throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
      }
    } else if (deckType.equals("PRIVATE")) { // 개인 단어장, 소유자와 사용자 일치 필수
      if (!deck.getOwnerUserId().equals(user.getUserId())) {
        throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
      }
    }

    // 단어장 구독 여부 확인
    userDeckSubscriptionRepository
        .findByUser_UserIdAndDeck_DeckId(user.getUserId(), deck.getDeckId())
        .orElseThrow(() -> new CustomException(ErrorCode.FORBIDDEN_ACCESS));
  }
}
