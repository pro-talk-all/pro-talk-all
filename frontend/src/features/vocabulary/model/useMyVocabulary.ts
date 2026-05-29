import { useCallback, useEffect, useState } from 'react';
import { vocabularyApi } from '../api/vocabularyApi';
import { useSelectedVocabulary } from './useSelectedVocabulary';
import {
  mapDeckToVocabulary,
  sortVocabulariesByCreatedAtDesc,
} from './vocabularyMapper';
import type { Vocabulary } from '../types/vocabulary.types';

interface UseMyVocabularyOptions {
  currentUserName?: string;
}

export function useMyVocabulary({ currentUserName }: UseMyVocabularyOptions = {}) {
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
  } = useSelectedVocabulary(vocabularies);

  const fetchMyDecks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await vocabularyApi.getMyDecks();
      await Promise.all(
        response.decks
          .filter((deck) => deck.subscriptionId)
          .map((deck) => vocabularyApi.syncMyDeck(deck.subscriptionId))
      );

      const syncedResponse = await vocabularyApi.getMyDecks();
      const mappedVocabularies = syncedResponse.decks.map((deck) =>
        mapDeckToVocabulary(deck, { currentUserName, useMyWordCount: false })
      );
      setVocabularies(sortVocabulariesByCreatedAtDesc(mappedVocabularies));
    } catch {
      setError('단어장을 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [currentUserName]);

  useEffect(() => {
    fetchMyDecks();
  }, [fetchMyDecks]);

  return {
    vocabularies,
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
    refetchMyDecks: fetchMyDecks,
    isLoading,
    error,
  };
}
