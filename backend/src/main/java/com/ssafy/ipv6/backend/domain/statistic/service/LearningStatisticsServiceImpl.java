package com.ssafy.ipv6.backend.domain.statistic.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoresResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.entity.DailyWordStatsEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckStudyLogEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.DailyWordStatsRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckStudyLogRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestAttemptRepository;
import jakarta.transaction.Transactional;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class LearningStatisticsServiceImpl implements LearningStatisticsService {

  private final LearningStatisticsRepository learningStatisticsRepository;
  private final SimulationRepository simulationRepository;
  private final DailyWordStatsRepository dailyWordStatsRepository;
  private final DeckStudyLogRepository deckStudyLogRepository;
  private final VocabTestAttemptRepository vocabTestAttemptRepository;
  private final DeckRepository deckRepository;
  private final UserRepository userRepository;
  private final AuthService authService;

  @Override
  public LearningStatisticsResponseDto getLearningStatistics(LoginUserDto loginUser, UUID userId) {

    authService.validateSelfOrAdmin(loginUser, userId);

    LearningStatisticsEntity statistics = getOrCreateStatistics(userId);
    LearningActivitySummary activitySummary =
        LearningActivitySummary.from(
            simulationRepository.findByUser_UserIdOrderByCreatedAtDesc(userId),
            dailyWordStatsRepository.findByUser_UserIdOrderByDailyStatDateDesc(userId),
            deckStudyLogRepository.findByUser_UserIdOrderByStudyAtDesc(userId),
            vocabTestAttemptRepository.findByUser_UserIdOrderByCreatedAtDesc(userId));

    return LearningStatisticsResponseDto.builder()
        .scoreComprehension(statistics.getScoreComprehension())
        .scoreAccuracy(statistics.getScoreAccuracy())
        .scoreEtiquette(statistics.getScoreEtiquette())
        .scoreExpression(statistics.getScoreExpression())
        .scoreClarity(statistics.getScoreClarity())
        .totalVocabCount(activitySummary.getTotalVocabCount())
        .totalSimulCount(activitySummary.getTotalSimulationCount())
        .streakDays(activitySummary.calculateStreakDays())
        .studiedLogs(activitySummary.toStudiedLogs())
        .build();
  }

  /*
   * 시뮬레이션 완료 후 AI가 응답한 5대점수를 받아오는 메서드
   * - 5대 점수 각각의 평균점수를 통계 테이블에 저장함
   */
  @Override
  public void applySimulationResult(UUID userId, SimulationScoresResponseDto response) {

    LearningStatisticsEntity statistics = getOrCreateStatistics(userId);

    statistics.updateScores(
        response.getScoreComprehension(),
        response.getScoreAccuracy(),
        response.getScoreEtiquette(),
        response.getScoreExpression(),
        response.getScoreClarity());
    statistics.incrementSimulCount();
  }

  /*
   * 단어장 테스트 통과 시 학습한 단어장의 개수를 한개 늘리는 메서드
   * - 해당 유저가 이미 vocabId의 단어장을 이미 통과한 적이 있는지 확인
   * -
   */
  @Override
  public void applyDeckResult(UUID userId, Long vocabId) {

    LearningStatisticsEntity statistics = getOrCreateStatistics(userId);

    statistics.incrementVocabCount();
  }

  @Override
  public void logDeckStudy(UUID userId, UUID deckId, Integer duration) {
    UserEntity user = getUserOrThrow(userId);
    DeckEntity deck = getDeckOrThrow(deckId);

    // 1. 단어장 학습 로그 저장
    // builder() 사용
    DeckStudyLogEntity log =
        DeckStudyLogEntity.builder()
            .user(user)
            .deck(deck)
            .studyDuration(duration)
            .studyAt(LocalDateTime.now())
            .build();

    deckStudyLogRepository.save(log);
  }

  @Override
  public void updateDailyCorrectCount(UUID userId, int correctCount) {
    UserEntity user = getUserOrThrow(userId);

    LocalDate today = LocalDate.now();
    DailyWordStatsEntity dailyStats =
        dailyWordStatsRepository
            .findByUser_UserIdAndDailyStatDate(userId, today)
            .orElseGet(
                () ->
                    dailyWordStatsRepository.save(
                        DailyWordStatsEntity.builder()
                            .user(user)
                            .dailyStatDate(today)
                            .totalStudyTime(0)
                            .totalCorrectCount(0)
                            .build()));

    dailyStats.addCorrectCount(correctCount);
  }

  private LearningStatisticsEntity getOrCreateStatistics(UUID userId) {
    return learningStatisticsRepository
        .findByUserId(userId)
        .orElseGet(() -> learningStatisticsRepository.save(createInitializedStatistics(userId)));
  }

  private LearningStatisticsEntity createInitializedStatistics(UUID userId) {
    return LearningStatisticsEntity.builder().userId(userId).build();
  }

  private UserEntity getUserOrThrow(UUID userId) {
    return userRepository
        .findById(userId)
        .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
  }

  private DeckEntity getDeckOrThrow(UUID deckId) {
    return deckRepository
        .findById(deckId)
        .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));
  }
}
