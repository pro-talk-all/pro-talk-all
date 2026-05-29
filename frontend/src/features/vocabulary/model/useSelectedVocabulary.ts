import { useCallback, useMemo, useState } from 'react';
import type { Vocabulary } from '../types/vocabulary.types';

export const useSelectedVocabulary = (vocabularies: Vocabulary[]) => {
  const [selectedVocabularyId, setSelectedVocabularyId] = useState<string | null>(null);

  const selectedVocabulary = useMemo(
    () => vocabularies.find((vocabulary) => vocabulary.id === selectedVocabularyId) ?? null,
    [selectedVocabularyId, vocabularies]
  );

  const selectVocabulary = useCallback((id: string) => {
    setSelectedVocabularyId(id);
  }, []);

  const clearSelectedVocabulary = useCallback(() => {
    setSelectedVocabularyId(null);
  }, []);

  return {
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
  };
};
