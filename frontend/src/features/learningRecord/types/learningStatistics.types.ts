export interface StudiedLogDto {
  date: string;
  count: number;
  correctVocabCount: number;
  simulationCount: number;
}

export interface LearningStatisticsResponseDto {
  scoreComprehension: number;
  scoreAccuracy: number;
  scoreEtiquette: number;
  scoreExpression: number;
  scoreClarity: number;
  totalVocabCount: number;
  totalSimulCount: number;
  streakDays: number;
  studiedLogs: StudiedLogDto[];
}
