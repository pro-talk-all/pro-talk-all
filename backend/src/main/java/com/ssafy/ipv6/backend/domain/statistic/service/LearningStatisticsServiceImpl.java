package com.ssafy.ipv6.backend.domain.statistic.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoresResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import com.ssafy.ipv6.backend.domain.vocab.entity.DailyWordStatsEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckStudyLogEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.DailyWordStatsRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckStudyLogRepository;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.DailyStudyLogResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import com.ssafy.ipv6.backend.domain.vocab.entity.DailyWordStatsEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckStudyLogEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.DailyWordStatsRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckStudyLogRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.VocabTestAttemptRepository;
import com.ssafy.ipv6.backend.domain.vocab.repository.DeckRepository;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import java.time.LocalDateTime;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class LearningStatisticsServiceImpl implements LearningStatisticsService{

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

        LearningStatisticsEntity statistics = learningStatisticsRepository.findByUserId(userId)
                .orElseGet(() -> {
                    LearningStatisticsEntity newStatistics = LearningStatisticsEntity.builder()
                            .userId(userId)
                            .scoreComprehension(36)
                            .scoreAccuracy(36)
                            .scoreEtiquette(36)
                            .scoreExpression(36)
                            .scoreClarity(36)
                            .build();
                    return learningStatisticsRepository.save(newStatistics);
                });

        // 1. 모든 학습 기록 가져오기 (날짜별 카운트 & 상세 정보)
        Map<LocalDate, Integer> dailyCountMap = new HashMap<>(); // 전체 활동량 (잔디용)
        Map<LocalDate, Integer> dailyCorrectVocabMap = new HashMap<>(); // 맞춘 단어 수
        Map<LocalDate, Integer> dailySimulationMap = new HashMap<>(); // 시뮬레이션 완료 수

        // 1-1. 시뮬레이션 기록
        List<SimulationAttemptEntity> simulations = simulationRepository.findByUser_UserIdOrderByCreatedAtDesc(userId);
        simulations.forEach(s -> {
            LocalDate date = s.getCreatedAt().toLocalDate();
            dailyCountMap.put(date, dailyCountMap.getOrDefault(date, 0) + 1);
            dailySimulationMap.put(date, dailySimulationMap.getOrDefault(date, 0) + 1);
        });

        // 1-2. 일일 단어 학습 통계
        List<DailyWordStatsEntity> dailyStats = dailyWordStatsRepository.findByUser_UserIdOrderByDailyStatDateDesc(userId);
        dailyStats.forEach(d -> {
            LocalDate date = d.getDailyStatDate();
            dailyCountMap.put(date, dailyCountMap.getOrDefault(date, 0) + 1);
            dailyCorrectVocabMap.put(date, dailyCorrectVocabMap.getOrDefault(date, 0) + d.getTotalCorrectCount());
        });

        // 1-3. 단어장 공부 로그
        List<DeckStudyLogEntity> deckLogs = deckStudyLogRepository.findByUser_UserIdOrderByStudyAtDesc(userId);
        deckLogs.forEach(d -> {
            LocalDate date = d.getStudyAt().toLocalDate();
            dailyCountMap.put(date, dailyCountMap.getOrDefault(date, 0) + 1);
        });

        // 1-4. 단어 테스트 기록
        List<TestAttemptEntity> testAttempts = vocabTestAttemptRepository.findByUser_UserIdOrderByCreatedAtDesc(userId);
        testAttempts.forEach(t -> {
            LocalDate date = t.getCreatedAt().toLocalDate();
            dailyCountMap.put(date, dailyCountMap.getOrDefault(date, 0) + 1);
        });

        // 날짜별 정렬된 유니크 날짜 리스트 (최신순 - 스트릭 계산용)
        List<LocalDate> activityDatesDesc = new ArrayList<>(dailyCountMap.keySet());
        activityDatesDesc.sort(Comparator.reverseOrder());

        // 스트릭 계산
        int streakDays = 0;
        if (!activityDatesDesc.isEmpty()) {
            LocalDate today = LocalDate.now();
            LocalDate yesterday = today.minusDays(1);
            LocalDate latest = activityDatesDesc.get(0);

            // 오늘이나 어제 학습했으면 스트릭 시작
            if (latest.equals(today) || latest.equals(yesterday)) {
                streakDays = 1;
                LocalDate current = latest;

                for (int i = 1; i < activityDatesDesc.size(); i++) {
                    LocalDate prev = activityDatesDesc.get(i);
                    // 연속된 날짜인지 확인 (하루 전)
                    if (current.minusDays(1).equals(prev)) {
                        streakDays++;
                        current = prev;
                    }
                    else {
                        break;
                    }
                }
            }
        }

        // 캘린더용 로그 리스트 (오름차순 반환)
        List<DailyStudyLogResponseDto> studiedLogs = new ArrayList<>();
        // 맵을 DTO 리스트로 변환
        for (Map.Entry<LocalDate, Integer> entry : dailyCountMap.entrySet()) {
            LocalDate date = entry.getKey();
            Integer count = entry.getValue();
            Integer correctVocabCount = dailyCorrectVocabMap.getOrDefault(date, 0);
            Integer simulationCount = dailySimulationMap.getOrDefault(date, 0);

            studiedLogs.add(new DailyStudyLogResponseDto(date, count, correctVocabCount, simulationCount));
        }
        // 날짜순 정렬
        studiedLogs.sort(Comparator.comparing(DailyStudyLogResponseDto::getDate));

        // 실제 데이터 기반으로 Total 재계산 (데이터 정합성 보장)
        int realTotalSimulCount = simulations.size();
        int realTotalVocabCount = dailyStats.stream().mapToInt(DailyWordStatsEntity::getTotalCorrectCount).sum();

        return LearningStatisticsResponseDto.builder()
                .scoreComprehension(statistics.getScoreComprehension())
                .scoreAccuracy(statistics.getScoreAccuracy())
                .scoreEtiquette(statistics.getScoreEtiquette())
                .scoreExpression(statistics.getScoreExpression())
                .scoreClarity(statistics.getScoreClarity())
                .totalVocabCount(realTotalVocabCount) // 재계산된 값 사용
                .totalSimulCount(realTotalSimulCount) // 재계산된 값 사용
                .streakDays(streakDays)
                .studiedLogs(studiedLogs)
                .build();
    }

    /*
     * 시뮬레이션 완료 후 AI가 응답한 5대점수를 받아오는 메서드
     * - 5대 점수 각각의 평균점수를 통계 테이블에 저장함
     */
    @Override
    public void applySimulationResult(UUID userId, SimulationScoresResponseDto response) {

        LearningStatisticsEntity statistics = learningStatisticsRepository.findByUserId(userId)
            .orElseGet(() -> {
                LearningStatisticsEntity newStatistics = LearningStatisticsEntity.builder()
                    .scoreComprehension(0)
                    .scoreClarity(0)
                    .scoreEtiquette(0)
                    .scoreExpression(0)
                    .scoreAccuracy(0)
                    .totalSimulCount(0)
                    .totalVocabCount(0)
                    .userId(userId)
                    .build();

                return learningStatisticsRepository.save(newStatistics);
            });

        statistics.updateScores(
            response.getScoreComprehension(),
            response.getScoreAccuracy(),
            response.getScoreEtiquette(),
            response.getScoreExpression(),
            response.getScoreClarity()
        );
        statistics.incrementSimulCount();
    }

    /*
     * 단어장 테스트 통과 시 학습한 단어장의 개수를 한개 늘리는 메서드
     * - 해당 유저가 이미 vocabId의 단어장을 이미 통과한 적이 있는지 확인
     * -
     */
    @Override
    public void applyDeckResult(UUID userId, Long vocabId) {

        LearningStatisticsEntity statistics = learningStatisticsRepository.findByUserId(userId)
            .orElseGet(() -> learningStatisticsRepository.save(
                LearningStatisticsEntity.builder()
                    .userId(userId)
                    .scoreComprehension(0)
                    .scoreClarity(0)
                    .scoreEtiquette(0)
                    .scoreExpression(0)
                    .scoreAccuracy(0)
                    .totalSimulCount(0)
                    .totalVocabCount(0)
                    .build()
            ));

        statistics.incrementVocabCount();


    }

    @Override
    public void logDeckStudy(UUID userId, UUID deckId, Integer duration) {
        UserEntity user = userRepository.findById(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        DeckEntity deck = deckRepository.findById(deckId)
            .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));

        // 1. 단어장 학습 로그 저장
        // builder() 사용
        DeckStudyLogEntity log = DeckStudyLogEntity.builder()
            .user(user)
            .deck(deck)
            .studyDuration(duration)
            .studyAt(LocalDateTime.now())
            .build();

        deckStudyLogRepository.save(log);

//        // 2. 일일 학습 통계 업데이트 (학습 시간 기록 제외 - 요구사항 변경)
//        LocalDate today = LocalDate.now();
//        DailyWordStatsEntity dailyStats = dailyWordStatsRepository.findByUser_UserIdAndDailyStatDate(userId, today)
//            .orElseGet(() -> dailyWordStatsRepository.save(
//                DailyWordStatsEntity.builder()
//                    .user(user)
//                    .dailyStatDate(today)
//                    .totalStudyTime(0)
//                    .totalCorrectCount(0)
//                    .build()
//            ));
//
//        dailyStats.addStudyTime(duration);
    }

    @Override
    public void updateDailyCorrectCount(UUID userId, int correctCount) {
        UserEntity user = userRepository.findById(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        LocalDate today = LocalDate.now();
        DailyWordStatsEntity dailyStats = dailyWordStatsRepository.findByUser_UserIdAndDailyStatDate(userId, today)
            .orElseGet(() -> dailyWordStatsRepository.save(
                DailyWordStatsEntity.builder()
                    .user(user)
                    .dailyStatDate(today)
                    .totalStudyTime(0)
                    .totalCorrectCount(0)
                    .build()
            ));

        dailyStats.addCorrectCount(correctCount);
    }


}
