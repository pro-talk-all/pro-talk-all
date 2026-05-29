import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { clamp } from '@/shared/lib/number';
import { vocabTestApi } from '../api/vocabTestApi';
import {
  buildVocabTestSubmitRequest,
  type VocabTestUserAnswers,
} from './vocabTest';
import type {
  TestItemDto,
  VocabTestSubmitResponseDto,
} from '../types/vocabularyTest.types';

interface UseVocabularyTestOptions {
  deckId?: string;
  onInvalidDeck?: () => void;
  onSubmitted?: (serverResult: VocabTestSubmitResponseDto) => void;
}

export function useVocabularyTest({
  deckId,
  onInvalidDeck,
  onSubmitted,
}: UseVocabularyTestOptions) {
  const [questions, setQuestions] = useState<TestItemDto[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<VocabTestUserAnswers>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setUserAnswers({});
  }, [deckId]);

  const fetchQuestions = useCallback(async () => {
    if (!deckId) {
      onInvalidDeck?.();
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await vocabTestApi.getTestQuestions(deckId);
      setQuestions(data.items || []);
    } catch {
      setError('테스트 문제를 불러오지 못했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [deckId, onInvalidDeck]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const currentQuestion = questions[currentIndex];
  const selectedChoiceNum = userAnswers[currentIndex];
  const isFinished = questions.length > 0 && currentIndex >= questions.length;

  const handleNext = useCallback(() => {
    const hasAnswer = userAnswers[currentIndex] !== undefined;
    if (!hasAnswer) {
      toast.error('답을 선택해주세요.');
      return;
    }

    setCurrentIndex((prev) => clamp(prev + 1, 0, questions.length));
  }, [currentIndex, questions.length, userAnswers]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => clamp(prev - 1, 0, questions.length));
  }, [questions.length]);

  const handleSelectOption = useCallback((choiceNum: number) => {
    setUserAnswers((prev) => ({ ...prev, [currentIndex]: choiceNum }));
  }, [currentIndex]);

  const submitTestResult = useCallback(async () => {
    if (!deckId) {
      onInvalidDeck?.();
      return;
    }

    const submitData = buildVocabTestSubmitRequest(questions, userAnswers);

    try {
      setIsLoading(true);
      const serverResult = await vocabTestApi.submitTestResult(deckId, submitData);
      onSubmitted?.(serverResult);
    } catch {
      toast.error('결과 저장 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [deckId, onInvalidDeck, onSubmitted, questions, userAnswers]);

  const progress = useMemo(() => ({
    current: currentIndex + 1,
    total: questions.length,
  }), [currentIndex, questions.length]);

  return {
    questions,
    currentQuestion,
    currentIndex,
    selectedChoiceNum,
    progress,
    isFinished,
    handleNext,
    handlePrev,
    handleSelectOption,
    submitTestResult,
    isLoading,
    error,
  };
}
