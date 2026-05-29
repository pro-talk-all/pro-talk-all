import type { Vocabulary } from '../types/vocabulary.types';

type VocabularyProgress = Vocabulary['progress'];

export const calculateVocabularyProgressPercent = ({
  current,
  total,
}: VocabularyProgress) => (
  total > 0 ? Math.round((current / total) * 100) : 0
);

export const isVocabularyProgressPerfect = ({ current, total }: VocabularyProgress) =>
  current === total;

export const isCompanyVocabularyCompleted = ({
  isCompany,
  completionCriteria,
  progress,
}: Pick<Vocabulary, 'isCompany' | 'completionCriteria' | 'progress'>) => (
  Boolean(isCompany && completionCriteria !== undefined && progress.current >= completionCriteria)
);
