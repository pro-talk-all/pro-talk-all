import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { vocabularyApi, type DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";
import { CreateButton } from "@/shared/ui/create-button";
import { VocabularyEditModal } from "@features/vocabulary/components/VocabularyEditModal";
import { CompanyVocabularyCard } from "@features/vocabulary/components/CompanyVocabularyCard.tsx";
import { LoadingSpinner } from "@/shared/ui/loading-spinner.tsx";

// Map backend DTO to frontend Vocabulary type for Admin page
const mapDeckToVocabulary = (deck: DeckSearchResponseDto): Vocabulary => ({
  id: deck.deckId,
  title: deck.deckTitle,
  creator: deck.ownerName,
  wordCount: deck.totalWordCount,
  deckType: deck.deckType as Vocabulary['deckType'],
  isCompany: deck.deckType === 'SHARED' || deck.deckType === 'COMPANY', // Assuming SHARED or COMPANY is for company admins
  // These fields are not applicable for the admin list view but required by the type
  status: 'not-started',
  progress: { current: 0, total: deck.totalWordCount },
  subId: deck.subscriptionId,
});

export function CompanyVocabulary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingDeckId, setEditingDeckId] = useState<string | null>(null); // To distinguish create vs edit

  const fetchAdminDecks = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await vocabularyApi.getAdminDecks();
      const mappedVocabs = response.decks.map(mapDeckToVocabulary);
      setVocabularies(mappedVocabs);
    } catch (err) {
      console.error('Failed to fetch admin decks:', err);
      setError('기업 단어장을 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminDecks();
  }, [fetchAdminDecks]);

  const handleOpenCreateModal = () => {
    setEditingDeckId(null);
    setIsEditModalOpen(true);
  };

  const handleOpenEditModal = (deckId: string) => {
    setEditingDeckId(deckId);
    setIsEditModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setEditingDeckId(null);
  };

  const handleSuccess = () => {
    handleCloseModal();
    fetchAdminDecks(); // Refresh the list on success
  };

  const filteredData = useMemo(() => {
    return vocabularies.filter((vocab) =>
      vocab.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, vocabularies]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">기업 단어장 관리</h1>
          <p className="text-gray-600">소속된 직원을 위한 단어장을 생성하고 관리합니다.</p>
        </div>

        <div className="flex gap-3">
          {/* 검색창 */}
          <div className="relative">
            <input
              type="text"
              placeholder="단어장 제목 검색"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-400 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 transition-all"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <CreateButton onClick={handleOpenCreateModal} />
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <div className="flex items-center justify-center h-64 text-red-600">
          {error}
        </div>
      ) : filteredData.length > 0 ? (
        <div className="grid gap-x-6 gap-y-12 justify-start [grid-template-columns:repeat(auto-fit,240px)] pb-10">
          {filteredData.map((vocab) => (
            <CompanyVocabularyCard
              key={vocab.id}
              data={vocab}
              onEdit={handleOpenEditModal}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400">
          <p className="text-lg font-medium">기업 단어장이 없습니다.</p>
          <p className="text-sm">새로운 단어장을 생성해 보세요.</p>
        </div>
      )}

      {isEditModalOpen && (
        <VocabularyEditModal
          mode={editingDeckId ? 'edit' : 'create'}
          deckId={editingDeckId} // Pass deckId for admin edits
          onClose={handleCloseModal}
          onSuccess={handleSuccess}
          isAdmin={true} // Flag to indicate admin mode
          deckType={"COMPANY"} // Assuming all decks managed here are COMPANY type
        />
      )}
    </div>
  );
}