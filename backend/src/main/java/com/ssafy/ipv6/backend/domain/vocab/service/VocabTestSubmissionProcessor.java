package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ojt.progress.service.UserOjtProgressService;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.VocabTestRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestSubmitResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestQuestionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestUserAnswerEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestAttemptRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestUserAnswerRepository;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class VocabTestSubmissionProcessor {

  private final UserRepository userRepository;
  private final VocabTestRepository vocabTestRepository;
  private final VocabTestAttemptRepository vocabTestAttemptRepository;
  private final VocabTestUserAnswerRepository vocabTestUserAnswerRepository;
  private final LearningStatisticsService learningStatisticsService;
  private final UserOjtProgressService userOjtProgressService;

  VocabTestSubmitResponseDto submit(LoginUserDto user, DeckEntity deck, VocabTestRequestDto dto) {
    UserEntity userEntity =
        userRepository
            .findByUserId(user.getUserId())
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

    boolean isPassed = getRequiredStudyCount(deck) <= dto.getCorrectCount();
    TestAttemptEntity attempt = saveAttempt(userEntity, deck, dto, isPassed);
    List<TestUserAnswerEntity> savedAnswers = saveAnswers(attempt, dto);

    learningStatisticsService.updateDailyCorrectCount(user.getUserId(), attempt.getCorrectCount());
    userOjtProgressService.updateProgressAfterVocabTest(user.getUserId(), isPassed);

    return VocabTestSubmitResponseDto.builder()
        .correctCount(attempt.getCorrectCount())
        .totalCount(attempt.getDeck().getWordsCount())
        .wrongVocabs(toWrongVocabs(savedAnswers))
        .build();
  }

  private int getRequiredStudyCount(DeckEntity deck) {
    return deck.getDeckReqStudyCount() != null ? deck.getDeckReqStudyCount() : 0;
  }

  private TestAttemptEntity saveAttempt(
      UserEntity userEntity, DeckEntity deck, VocabTestRequestDto dto, boolean isPassed) {
    TestAttemptEntity attempt =
        TestAttemptEntity.builder()
            .user(userEntity)
            .deck(deck)
            .correctCount(dto.getCorrectCount())
            .isPassed(isPassed)
            .build();

    return vocabTestAttemptRepository.save(attempt);
  }

  private List<TestUserAnswerEntity> saveAnswers(
      TestAttemptEntity attempt, VocabTestRequestDto dto) {
    List<TestUserAnswerEntity> answerEntities =
        dto.getUserAnswers().stream().map(answer -> toAnswerEntity(attempt, answer)).toList();

    return vocabTestUserAnswerRepository.saveAll(answerEntities);
  }

  private TestUserAnswerEntity toAnswerEntity(
      TestAttemptEntity attempt, VocabTestRequestDto.AnswerDto answer) {
    TestQuestionEntity question = vocabTestRepository.getReferenceById(answer.getTestQuestionId());
    boolean isCorrect = Objects.equals(answer.getUserAnswer(), question.getCorrectAnswer());

    return TestUserAnswerEntity.builder()
        .testUserAnswer(answer.getUserAnswer())
        .testAttempt(attempt)
        .testQuestion(question)
        .isCorrect(isCorrect)
        .build();
  }

  private List<VocabTestSubmitResponseDto.WrongVocabDto> toWrongVocabs(
      List<TestUserAnswerEntity> answers) {
    return answers.stream()
        .filter(answer -> !answer.isCorrect())
        .map(VocabTestSubmissionProcessor::toWrongVocab)
        .toList();
  }

  private static VocabTestSubmitResponseDto.WrongVocabDto toWrongVocab(
      TestUserAnswerEntity answer) {
    WordEntity word = answer.getTestQuestion().getWord();
    return VocabTestSubmitResponseDto.WrongVocabDto.builder()
        .word(word.getWordTerm())
        .meaning(word.getWordDescription())
        .build();
  }
}
