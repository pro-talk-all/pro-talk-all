import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import type { WordSearchResponseDto } from '../types/vocabulary.types';
import {
  getAvailableSearchResults,
  getVocabularyEditValidationMessage,
  loadVocabularyEditInitialData,
  saveVocabularyEdit,
  searchVocabularyWords,
  type VocabularyEditMode,
} from './vocabularyEdit';

export type { VocabularyEditMode } from './vocabularyEdit';

interface UseVocabularyEditOptions {
  mode: VocabularyEditMode;
  subscriptionId?: string;
  deckId?: string;
  showRequiredCount?: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function useVocabularyEdit({
  mode,
  subscriptionId,
  deckId,
  showRequiredCount,
  onClose,
  onSuccess,
}: UseVocabularyEditOptions) {
  const [deckTitle, setDeckTitle] = useState('');
  const [deckReqStudyCount, setDeckReqStudyCount] = useState<number | undefined>(undefined);
  const [myWords, setMyWords] = useState<WordSearchResponseDto[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<WordSearchResponseDto[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const data = await loadVocabularyEditInitialData({ mode, subscriptionId, deckId });
        if (!data) return;

        setDeckTitle(data.deckTitle);
        setMyWords(data.words);
        setDeckReqStudyCount(data.deckReqStudyCount);
      } catch {
        toast.error('단어장 정보를 불러올 수 없습니다.');
        onClose();
      }
    };

    fetchInitialData();
  }, [deckId, mode, onClose, subscriptionId]);

  useEffect(() => {
    const search = async () => {
      setIsSearching(true);
      setSearchResults(await searchVocabularyWords(searchTerm));
      setIsSearching(false);
    };

    const timer = setTimeout(() => {
      search();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredSearchResults = useMemo(
    () => getAvailableSearchResults(searchResults, myWords),
    [myWords, searchResults]
  );

  const handleAddWord = useCallback((word: WordSearchResponseDto) => {
    setMyWords((prev) => [...prev, word]);
  }, []);

  const handleRemoveWord = useCallback((wordId: number) => {
    setMyWords((prev) => prev.filter((word) => word.wordId !== wordId));
  }, []);

  const validate = useCallback(() => {
    const validationMessage = getVocabularyEditValidationMessage({
      deckTitle,
      wordCount: myWords.length,
      deckReqStudyCount,
      showRequiredCount,
    });

    if (!validationMessage) return true;

    toast.error(validationMessage);
    return false;
  }, [deckReqStudyCount, deckTitle, myWords.length, showRequiredCount]);

  const handleSave = useCallback(async () => {
    if (!validate()) return;

    try {
      const successMessage = await saveVocabularyEdit({
        mode,
        subscriptionId,
        deckId,
        deckTitle,
        words: myWords,
        deckReqStudyCount,
        showRequiredCount,
      });

      if (!successMessage) return;

      toast.success(successMessage);
      onSuccess?.();
      onClose();
    } catch {
      toast.error('작업 처리에 실패했습니다.');
    }
  }, [
    deckId,
    deckReqStudyCount,
    deckTitle,
    mode,
    myWords,
    onClose,
    onSuccess,
    showRequiredCount,
    subscriptionId,
    validate,
  ]);

  return {
    deckTitle,
    setDeckTitle,
    deckReqStudyCount,
    setDeckReqStudyCount,
    myWords,
    searchTerm,
    setSearchTerm,
    filteredSearchResults,
    isSearching,
    handleAddWord,
    handleRemoveWord,
    handleSave,
  };
}
