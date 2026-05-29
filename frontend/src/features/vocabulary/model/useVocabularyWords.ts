import { useCallback, useEffect, useState } from 'react';
import { vocabularyApi } from '../api/vocabularyApi';
import { wordApi } from '../api/wordApi';
import type { WordSearchResponseDto } from '../types/vocabulary.types';

interface UseVocabularyWordsOptions {
  deckId?: string;
  subscriptionId?: string;
  preferSubscriptionWords?: boolean;
}

export function useVocabularyWords({
  deckId,
  subscriptionId,
  preferSubscriptionWords = false,
}: UseVocabularyWordsOptions) {
  const [words, setWords] = useState<WordSearchResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWords = useCallback(async () => {
    try {
      setError(null);

      if (preferSubscriptionWords && subscriptionId) {
        setIsLoading(true);
        const data = await wordApi.getStudyWords(subscriptionId);
        setWords(data?.words ?? []);
        return;
      }

      if (deckId) {
        setIsLoading(true);
        setWords(await vocabularyApi.getDeckWords(deckId));
        return;
      }

      setWords([]);
    } catch {
      setError('단어 목록을 불러오지 못했습니다.');
      setWords([]);
    } finally {
      setIsLoading(false);
    }
  }, [deckId, preferSubscriptionWords, subscriptionId]);

  useEffect(() => {
    fetchWords();
  }, [fetchWords]);

  return {
    words,
    isLoading,
    error,
    refetchWords: fetchWords,
  };
}
