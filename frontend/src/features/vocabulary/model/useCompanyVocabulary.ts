import { useCallback, useEffect, useMemo, useState } from 'react';
import { vocabularyApi } from '../api/vocabularyApi';
import { filterVocabulariesByTitle, mapAdminDecksToVocabularies } from './vocabularyMapper';
import { useSelectedVocabulary } from './useSelectedVocabulary';
import type { Vocabulary } from '../types/vocabulary.types';

export function useCompanyVocabulary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingDeckId, setEditingDeckId] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const {
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
  } = useSelectedVocabulary(vocabularies);

  const fetchDecks = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await vocabularyApi.getAdminDecks();
      setVocabularies(mapAdminDecksToVocabularies(response));
      setError(null);
    } catch {
      setError('단어장을 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDecks();
  }, [fetchDecks]);

  const handleEdit = useCallback((id: string) => {
    setEditingDeckId(id);
    setIsEditModalOpen(true);
  }, []);

  const handleGoCreate = useCallback(() => {
    setEditingDeckId(null);
    setIsEditModalOpen(true);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setIsEditModalOpen(false);
    setEditingDeckId(null);
  }, []);

  const filteredVocabularies = useMemo(
    () => filterVocabulariesByTitle(vocabularies, searchTerm),
    [searchTerm, vocabularies]
  );

  return {
    searchTerm,
    setSearchTerm,
    filteredVocabularies,
    selectedVocabulary,
    selectVocabulary,
    clearSelectedVocabulary,
    editingDeckId,
    isEditModalOpen,
    handleEdit,
    handleGoCreate,
    handleCloseEditModal,
    fetchDecks,
    isLoading,
    error,
  };
}
