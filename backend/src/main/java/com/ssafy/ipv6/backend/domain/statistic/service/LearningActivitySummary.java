package com.ssafy.ipv6.backend.domain.statistic.service;

import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.DailyStudyLogResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.DailyWordStatsEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.DeckStudyLogEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestAttemptEntity;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

final class LearningActivitySummary {

  private final Map<LocalDate, Integer> dailyCountMap = new HashMap<>();
  private final Map<LocalDate, Integer> dailyCorrectVocabMap = new HashMap<>();
  private final Map<LocalDate, Integer> dailySimulationMap = new HashMap<>();
  private int totalSimulationCount;
  private int totalVocabCount;

  static LearningActivitySummary from(
      List<SimulationAttemptEntity> simulations,
      List<DailyWordStatsEntity> dailyStats,
      List<DeckStudyLogEntity> deckLogs,
      List<TestAttemptEntity> testAttempts) {
    LearningActivitySummary summary = new LearningActivitySummary();
    summary.collectSimulationActivity(simulations);
    summary.collectDailyWordStats(dailyStats);
    summary.collectDeckStudyLogs(deckLogs);
    summary.collectTestAttempts(testAttempts);
    return summary;
  }

  int getTotalSimulationCount() {
    return totalSimulationCount;
  }

  int getTotalVocabCount() {
    return totalVocabCount;
  }

  int calculateStreakDays() {
    List<LocalDate> activityDatesDesc = new ArrayList<>(dailyCountMap.keySet());
    activityDatesDesc.sort(Comparator.reverseOrder());

    if (activityDatesDesc.isEmpty()) {
      return 0;
    }

    LocalDate today = LocalDate.now();
    LocalDate yesterday = today.minusDays(1);
    LocalDate latest = activityDatesDesc.get(0);
    if (!latest.equals(today) && !latest.equals(yesterday)) {
      return 0;
    }

    int streakDays = 1;
    LocalDate current = latest;
    for (int index = 1; index < activityDatesDesc.size(); index++) {
      LocalDate previous = activityDatesDesc.get(index);
      if (!current.minusDays(1).equals(previous)) {
        break;
      }

      streakDays++;
      current = previous;
    }

    return streakDays;
  }

  List<DailyStudyLogResponseDto> toStudiedLogs() {
    List<DailyStudyLogResponseDto> studiedLogs = new ArrayList<>();
    for (Map.Entry<LocalDate, Integer> entry : dailyCountMap.entrySet()) {
      LocalDate date = entry.getKey();
      studiedLogs.add(
          new DailyStudyLogResponseDto(
              date,
              entry.getValue(),
              dailyCorrectVocabMap.getOrDefault(date, 0),
              dailySimulationMap.getOrDefault(date, 0)));
    }

    studiedLogs.sort(Comparator.comparing(DailyStudyLogResponseDto::getDate));
    return studiedLogs;
  }

  private void collectSimulationActivity(List<SimulationAttemptEntity> simulations) {
    totalSimulationCount = simulations.size();
    simulations.forEach(
        simulation -> {
          LocalDate date = simulation.getCreatedAt().toLocalDate();
          incrementDailyCount(dailyCountMap, date);
          incrementDailyCount(dailySimulationMap, date);
        });
  }

  private void collectDailyWordStats(List<DailyWordStatsEntity> dailyStats) {
    dailyStats.forEach(
        dailyStat -> {
          LocalDate date = dailyStat.getDailyStatDate();
          incrementDailyCount(dailyCountMap, date);
          addDailyCount(dailyCorrectVocabMap, date, dailyStat.getTotalCorrectCount());
          totalVocabCount += dailyStat.getTotalCorrectCount();
        });
  }

  private void collectDeckStudyLogs(List<DeckStudyLogEntity> deckLogs) {
    deckLogs.forEach(
        deckLog -> incrementDailyCount(dailyCountMap, deckLog.getStudyAt().toLocalDate()));
  }

  private void collectTestAttempts(List<TestAttemptEntity> testAttempts) {
    testAttempts.forEach(
        testAttempt ->
            incrementDailyCount(dailyCountMap, testAttempt.getCreatedAt().toLocalDate()));
  }

  private void incrementDailyCount(Map<LocalDate, Integer> countsByDate, LocalDate date) {
    addDailyCount(countsByDate, date, 1);
  }

  private void addDailyCount(Map<LocalDate, Integer> countsByDate, LocalDate date, int count) {
    countsByDate.put(date, countsByDate.getOrDefault(date, 0) + count);
  }
}
