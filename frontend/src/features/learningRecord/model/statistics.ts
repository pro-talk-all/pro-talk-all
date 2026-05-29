import type { LearningStatisticsResponseDto } from '../types/learningStatistics.types';
import type { EvaluationScoreDto, SimulationScoreResponseDto } from '@/features/simulation';
import { isSameCalendarDate, isValidDate, toDate } from '@/shared/lib/date';

export type AbilityKey = 'comprehension' | 'accuracy' | 'mannerScore' | 'expression' | 'clarity';
export type AbilityScores = Record<AbilityKey, number>;
export type LearningStatisticsData = LearningStatisticsResponseDto;
export type LearningSimulationScoreData = SimulationScoreResponseDto;

export interface LearningActivityCounts {
  learnedWords: number;
  completedSimulations: number;
}

export const ZERO_ABILITY_SCORES: AbilityScores = {
  comprehension: 0,
  accuracy: 0,
  mannerScore: 0,
  expression: 0,
  clarity: 0,
};

const isSameDateValue = (dateValue: string, targetDate: Date) => {
  const date = toDate(dateValue);
  return isValidDate(date) && isSameCalendarDate(date, targetDate);
};

const toAbilityScores = ({
  scoreComprehension,
  scoreAccuracy,
  scoreEtiquette,
  scoreExpression,
  scoreClarity,
}: Pick<
  LearningStatisticsResponseDto | EvaluationScoreDto,
  'scoreComprehension' | 'scoreAccuracy' | 'scoreEtiquette' | 'scoreExpression' | 'scoreClarity'
>): AbilityScores => ({
  comprehension: scoreComprehension,
  accuracy: scoreAccuracy,
  mannerScore: scoreEtiquette,
  expression: scoreExpression,
  clarity: scoreClarity,
});

export const getLearningActivityCounts = ({
  statistics,
  selectedDate,
  fallback,
}: {
  statistics: LearningStatisticsResponseDto | null;
  selectedDate?: Date | null;
  fallback?: Partial<LearningActivityCounts>;
}): LearningActivityCounts => {
  if (!selectedDate) {
    return {
      learnedWords: statistics?.totalVocabCount ?? fallback?.learnedWords ?? 0,
      completedSimulations: statistics?.totalSimulCount ?? fallback?.completedSimulations ?? 0,
    };
  }

  const log = statistics?.studiedLogs?.find((studiedLog) => (
    isSameDateValue(studiedLog.date, selectedDate)
  ));

  return {
    learnedWords: log?.correctVocabCount ?? 0,
    completedSimulations: log?.simulationCount ?? 0,
  };
};

export const getLearningAbilityScores = ({
  statistics,
  simulationScores,
  selectedDate,
  fallback,
}: {
  statistics: LearningStatisticsResponseDto | null;
  simulationScores: SimulationScoreResponseDto | null;
  selectedDate?: Date | null;
  fallback?: AbilityScores;
}): AbilityScores => {
  if (!selectedDate) {
    return statistics ? toAbilityScores(statistics) : fallback ?? ZERO_ABILITY_SCORES;
  }

  const dailyEvaluations = simulationScores?.evaluationDto.filter((evaluation) => (
    evaluation.createdAt && isSameDateValue(evaluation.createdAt, selectedDate)
  )) ?? [];

  if (dailyEvaluations.length === 0) {
    return ZERO_ABILITY_SCORES;
  }

  const totals = dailyEvaluations.reduce((sum, evaluation) => ({
    scoreComprehension: sum.scoreComprehension + evaluation.scoreComprehension,
    scoreAccuracy: sum.scoreAccuracy + evaluation.scoreAccuracy,
    scoreEtiquette: sum.scoreEtiquette + evaluation.scoreEtiquette,
    scoreExpression: sum.scoreExpression + evaluation.scoreExpression,
    scoreClarity: sum.scoreClarity + evaluation.scoreClarity,
  }), {
    scoreComprehension: 0,
    scoreAccuracy: 0,
    scoreEtiquette: 0,
    scoreExpression: 0,
    scoreClarity: 0,
  });

  const count = dailyEvaluations.length;

  return toAbilityScores({
    scoreComprehension: Math.round(totals.scoreComprehension / count),
    scoreAccuracy: Math.round(totals.scoreAccuracy / count),
    scoreEtiquette: Math.round(totals.scoreEtiquette / count),
    scoreExpression: Math.round(totals.scoreExpression / count),
    scoreClarity: Math.round(totals.scoreClarity / count),
  });
};

export const getAverageLearningAbilityScore = (statistics: LearningStatisticsResponseDto) => Math.round((
  statistics.scoreComprehension +
  statistics.scoreAccuracy +
  statistics.scoreEtiquette +
  statistics.scoreExpression +
  statistics.scoreClarity
) / 5);
