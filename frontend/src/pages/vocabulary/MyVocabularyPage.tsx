import { useState, useEffect } from 'react';
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";
import { VocabularyCard } from "@features/vocabulary/components/VocabularyCard.tsx";
// import { AddVocabularyCard } from "@features/vocabulary/components/AddVocabularyCard.tsx";
import { VocabularyDetailModal } from "@features/vocabulary/components/VocabularyDetailModal.tsx";
import { vocabularyApi, type DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";

// Map backend DTO to frontend Vocabulary type
const mapDeckToVocabulary = (deck: DeckSearchResponseDto): Vocabulary => {
  const current = deck.correctCount || 0;
  const total = deck.myWordCount || deck.totalWordCount || 0; // Use myWordCount if available

  return {
    subId: deck.subscriptionId,
    id: deck.deckId,
    title: deck.deckTitle,
    creator: deck.ownerName,
    wordCount: total, // Use the new total
    status: deck.passed ? 'completed' : 'learning',
    progress: { current, total },
    score: deck.passed ? Math.round(((deck.correctCount || 0) / total) * 100) : undefined,

    isCompany: deck.deckType === 'SHARED',
    completionCriteria: deck.deckReqStudyCount,
  };
};

export function MyVocabularyPage() {
  const navigate = useNavigate();

  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);

  useEffect(() => {
    const fetchMyDecks = async () => {
      try {
        setIsLoading(true);
        const response = await vocabularyApi.getMyDecks();
        const decks = Array.isArray(response) ? response : (response?.decks || []);

        // 1. 매핑 진행
        const mappedVocabs = decks.map(mapDeckToVocabulary);

        // 2. 최신순 정렬
        setVocabularies(mappedVocabs.reverse());

      } catch (err) {
        console.error('Failed to fetch my decks:', err);
        setError('단어장을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyDecks();
  }, []);

  const handleClick = (id: string) => {
    const target = vocabularies.find(v => v.id === id);
    if (target) setSelectedVocab(target);
  };

  const handleCloseModal = () => {
    setSelectedVocab(null);
  };

  const handleGoToAllVocab = () => {
    navigate('/app/vocabulary/all');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-600">단어장을 불러오는 중...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-10">나의 단어장</h1>
          <p className="text-gray-600">공부할 단어장을 선택하세요.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleGoToAllVocab}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors border border-gray-200 cursor-pointer"
          >
            추가하기
          </button>
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-10 ">
        {vocabularies.map((vocab) => (
          <VocabularyCard key={vocab.id} data={vocab} onClick={handleClick} />
        ))}
        {/*<AddVocabularyCard onClick={handleGoToAllVocab} />*/}
      </div>

      {/* 모달 조건부 렌더링 */}
      {selectedVocab && (
        <VocabularyDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
}
