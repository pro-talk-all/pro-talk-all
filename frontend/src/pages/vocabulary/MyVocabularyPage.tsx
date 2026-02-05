import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";
import { VocabularyCard } from "@features/vocabulary/components/VocabularyCard.tsx";
// import { AddVocabularyCard } from "@features/vocabulary/components/AddVocabularyCard.tsx";
import { VocabularyDetailModal } from "@features/vocabulary/components/VocabularyDetailModal.tsx";
import { vocabularyApi, type DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { Button } from "@/shared/ui/button";
import { ButtonGroup } from "@/shared/ui/button-group";

// Map backend DTO to frontend Vocabulary type
const mapDeckToVocabulary = (deck: DeckSearchResponseDto, currentUserName?: string): Vocabulary => {
  const current = deck.correctCount || 0;
  const total = deck.myWordCount ?? deck.totalWordCount ?? 0;

  return {
    subId: deck.subscriptionId,
    id: deck.deckId,
    title: deck.deckTitle,
    creator: deck.deckType === 'PRIVATE' ? (currentUserName || deck.ownerName) : deck.ownerName,
    wordCount: total,
    createdAt: deck.createDate,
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
  const companyId = useAuthStore((state) => state.userInfo?.company?.companyId);

  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'COMPANY' | 'GENERAL'>('ALL');

  const fetchMyDecks = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await vocabularyApi.getMyDecks();
      const decks = Array.isArray(response) ? response : (response?.decks || []);

      // 회사 단어장 구성 변경 동기화
      await Promise.all(
        decks
          .filter((d) => d.subscriptionId)
          .map((d) => vocabularyApi.syncMyDeck(d.subscriptionId))
      );

      // 동기화 반영 재조회
      const syncedResponse = await vocabularyApi.getMyDecks();
      const syncedDecks = Array.isArray(syncedResponse) ? syncedResponse : (syncedResponse?.decks || []);

      // 1. 매핑 적용
      const mappedVocabs = syncedDecks.map((deck) => mapDeckToVocabulary(deck, currentUserName));

      // 2. 생성일 최신순 정렬
      setVocabularies(
        mappedVocabs.sort((a, b) => {
          const aTime = a.createdAt ? Date.parse(a.createdAt) : 0;
          const bTime = b.createdAt ? Date.parse(b.createdAt) : 0;
          return bTime - aTime;
        })
      );
    } catch (err) {
      console.error('Failed to fetch my decks:', err);
      setError('단어장을 불러오는 데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyDecks();
  }, [fetchMyDecks]);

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

  const filteredVocabularies = useMemo(() => {
    if (selectedCategory === 'ALL') return vocabularies;
    if (selectedCategory === 'COMPANY') return vocabularies.filter(v => v.deckType === 'SHARED');
    return vocabularies.filter(v => v.deckType !== 'SHARED');
  }, [selectedCategory, vocabularies]);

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
          <h1 className="text-2xl font-bold text-gray-900 mb-10 font-nexon">나의 단어장</h1>
          <p className="text-gray-600">공유된 단어장을 선택해 보세요</p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <button
            onClick={handleGoToAllVocab}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors border border-gray-200 cursor-pointer"
          >
            편집하기
          </button>
          {companyId && (
            <ButtonGroup className="p-1 rounded-xl bg-gray-200">
              {[
                { key: 'COMPANY', label: '기업' },
                { key: 'GENERAL', label: '일반' },
                { key: 'ALL', label: '전체' },
              ].map((tab) => {
                const isSelected = selectedCategory === tab.key;
                return (
                  <Button
                    key={tab.key}
                    onClick={() => setSelectedCategory(isSelected ? 'ALL' : (tab.key as 'ALL' | 'COMPANY' | 'GENERAL'))}
                    variant="ghost"
                    className={`px-4 py-1.5 text-sm font-bold transition-all h-auto ${isSelected
                      ? 'bg-[#5B85EA] text-white shadow-md hover:bg-[#4a70d0] hover:text-white'
                      : 'text-gray-500 hover:text-gray-700 bg-transparent'
                      }`}
                  >
                    {tab.label}
                  </Button>
                );
              })}
            </ButtonGroup>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-10 ">
        {filteredVocabularies.map((vocab) => (
          <VocabularyCard key={vocab.id} data={vocab} onClick={handleClick} />
        ))}
        {/*<AddVocabularyCard onClick={handleGoToAllVocab} />*/}
      </div>

      {selectedVocab && (
        <VocabularyDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
          onUpdated={fetchMyDecks}
        />
      )}
    </div>
  );
}
