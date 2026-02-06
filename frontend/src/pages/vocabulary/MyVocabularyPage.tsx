import { useState, useEffect } from 'react';
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";
import { VocabularyCard } from "@features/vocabulary/components/VocabularyCard.tsx";
// import { AddVocabularyCard } from "@features/vocabulary/components/AddVocabularyCard.tsx";
import { VocabularyDetailModal } from "@features/vocabulary/components/VocabularyDetailModal.tsx";
import { vocabularyApi, type DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";
import { useAuthStore } from "@/features/auth/model/useAuthStore";

// Map backend DTO to frontend Vocabulary type
const mapDeckToVocabulary = (deck: DeckSearchResponseDto, currentUserName?: string): Vocabulary => {
  const current = deck.correctCount || 0;
  const total = deck.totalWordCount || 0;

  return {
    subId: deck.subscriptionId,
    id: deck.deckId,
    title: deck.deckTitle,
    creator: deck.deckType === 'PRIVATE' ? (currentUserName || deck.ownerName) : deck.ownerName,
    wordCount: total,
    deckType: deck.deckType,
    status: deck.passed ? 'completed' : 'learning',
    progress: { current, total },
    score: deck.passed ? Math.round(((deck.correctCount || 0) / deck.totalWordCount) * 100) : undefined,

    isCompany: deck.deckType === 'SHARED',
    isPrivate: deck.deckType === 'PRIVATE',
    completionCriteria: deck.deckReqStudyCount,
  };
};

export function MyVocabularyPage() {
  const navigate = useNavigate();
  const currentUserName = useAuthStore((state) => state.userInfo?.name);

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

        await Promise.all(
          decks
            .filter((d) => d.subscriptionId)
            .map((d) => vocabularyApi.syncMyDeck(d.subscriptionId))
        );

        const syncedResponse = await vocabularyApi.getMyDecks();
        const syncedDecks = Array.isArray(syncedResponse) ? syncedResponse : (syncedResponse?.decks || []);

        // 1. 매핑 진행
        const mappedVocabs = syncedDecks.map((deck) => mapDeckToVocabulary(deck, currentUserName));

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
  }, [currentUserName]);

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
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-p-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            </div>
            <h1 className="font-nexon text-2xl font-bold text-p-black">나의 단어장</h1>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleGoToAllVocab}
            className="flex items-center gap-1 text-p-black hover:text-p-gray-5 text-sm font-medium bg-p-gray-3 px-3 py-1.5 rounded-lg border border-gray-200 transition-colors cursor-pointer"
          >
            편집하기
          </button>
        </div>
      </div>
      <p className="text-p-gray-6 font-medium mb-12">공부할 단어장을 선택하세요.</p>

      {vocabularies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-10 ">
          {vocabularies.map((vocab) => (
            <VocabularyCard key={vocab.id} data={vocab} onClick={handleClick} />
          ))}
          {/*<AddVocabularyCard onClick={handleGoToAllVocab} />*/}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center text-gray-400 gap-4 py-16">
          <p className="text-lg font-medium text-gray-500">단어장 구독하러 가기</p>
          <button
            onClick={handleGoToAllVocab}
            className="px-6 py-3 bg-p-blue-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
          >
            전체 단어장 보기
          </button>
        </div>
      )}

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
