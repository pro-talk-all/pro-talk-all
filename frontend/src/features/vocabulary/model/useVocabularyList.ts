import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { vocabularyApi } from '../api/vocabularyApi';
import {
  filterVocabulariesByCategory,
  type VocabularyCategory,
} from './category';
import { useSelectedVocabulary } from './useSelectedVocabulary';
import {
  filterVocabulariesByTitle,
  mapDeckToVocabulary,
  sortVocabulariesByCreatedAtDesc,
} from './vocabularyMapper';
import type { Vocabulary } from '../types/vocabulary.types';

interface UseVocabularyListOptions {
  currentUserName?: string;
}

export function useVocabularyList({ currentUserName }: UseVocabularyListOptions = {}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [subscribedDeckIds, setSubscribedDeckIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<VocabularyCategory>('ALL');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const {
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
  } = useSelectedVocabulary(vocabularies);

  const fetchDecks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [availableDecksResponse, myDecksResponse] = await Promise.all([
        vocabularyApi.getAvailableDecks(),
        vocabularyApi.getMyDecks(),
      ]);

      const subscribedIds = new Set(myDecksResponse.decks.map((deck) => deck.deckId));
      setSubscribedDeckIds(subscribedIds);

      const mappedVocabularies = availableDecksResponse.decks.map((deck) =>
        mapDeckToVocabulary(deck, {
          currentUserName,
          isSubscribed: subscribedIds.has(deck.deckId),
        })
      );
      setVocabularies(sortVocabulariesByCreatedAtDesc(mappedVocabularies));
    } catch {
      setError('단어장을 불러오는 데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [currentUserName]);

  useEffect(() => {
    fetchDecks();
  }, [fetchDecks]);

  const handleGoCreate = useCallback(() => {
    setIsEditModalOpen(true);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setIsEditModalOpen(false);
  }, []);

  const isDeckSubscribed = useCallback(
    (deckId: string) => subscribedDeckIds.has(deckId),
    [subscribedDeckIds]
  );

  const handleSubscribe = useCallback(
    async (deckId: string) => {
      try {
        await vocabularyApi.subscribeDeck(deckId);
        await fetchDecks();
      } catch {
        toast.error('단어장 구독에 실패했습니다.');
      }
    },
    [fetchDecks]
  );

  const handleUnsubscribe = useCallback(
    async (deckId: string) => {
      try {
        await vocabularyApi.unsubscribeDeck(deckId);
        await fetchDecks();
      } catch {
        toast.error('단어장 구독 취소에 실패했습니다.');
      }
    },
    [fetchDecks]
  );

  const filteredVocabularies = useMemo(() => {
    const titleFilteredVocabularies = filterVocabulariesByTitle(vocabularies, searchTerm);
    return filterVocabulariesByCategory(titleFilteredVocabularies, selectedCategory);
  }, [searchTerm, selectedCategory, vocabularies]);

  return {
    searchTerm,
    setSearchTerm,
    filteredVocabularies,
    selectedCategory,
    setSelectedCategory,
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
    isDeckSubscribed,
    handleSubscribe,
    handleUnsubscribe,
    isEditModalOpen,
    handleGoCreate,
    handleCloseEditModal,
    isLoading,
    error,
  };
}
