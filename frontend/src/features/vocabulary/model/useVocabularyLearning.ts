import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { learningStatisticsApi } from '@/features/learningRecord';
import { wordApi } from '../api/wordApi';
import { clamp } from '@/shared/lib/number';
import {
  getCurrentVocabularyLearningWord,
  isVocabularyLearningFinished,
  mapStudyWordsToLearningWords,
  type VocabularyLearningWord,
} from './learning';
import { getElapsedSeconds, nowMs } from '@/shared/lib/time';

interface UseVocabularyLearningOptions {
  vocabId?: string;
  onInvalidDeck?: () => void;
}

export function useVocabularyLearning({
  vocabId,
  onInvalidDeck,
}: UseVocabularyLearningOptions) {
  const [words, setWords] = useState<VocabularyLearningWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const startTimeRef = useRef<number>(nowMs());
  const hasLoggedRef = useRef(false);

  useEffect(() => {
    setCurrentIndex(0);
    startTimeRef.current = nowMs();
    hasLoggedRef.current = false;
  }, [vocabId]);

  const fetchLearningWords = useCallback(async () => {
    if (!vocabId) {
      onInvalidDeck?.();
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await wordApi.getStudyWords(vocabId);

      setWords(mapStudyWordsToLearningWords(data.words));
    } catch {
      setError('학습 단어를 불러오지 못했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [onInvalidDeck, vocabId]);

  useEffect(() => {
    fetchLearningWords();
  }, [fetchLearningWords]);

  const isFinished = isVocabularyLearningFinished(currentIndex, words.length);

  useEffect(() => {
    if (!isFinished || hasLoggedRef.current || !vocabId || words.length === 0) return;

    learningStatisticsApi
      .logDeckStudy(vocabId, getElapsedSeconds(startTimeRef.current))
      .catch(() => undefined);
    hasLoggedRef.current = true;
  }, [isFinished, vocabId, words.length]);

  const currentWord = useMemo(
    () => getCurrentVocabularyLearningWord(words, currentIndex),
    [currentIndex, words]
  );

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => clamp(prev - 1, 0, words.length));
  }, [words.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => clamp(prev + 1, 0, words.length));
  }, [words.length]);

  return {
    words,
    currentWord,
    currentIndex,
    isFinished,
    handlePrev,
    handleNext,
    isLoading,
    error,
  };
}
