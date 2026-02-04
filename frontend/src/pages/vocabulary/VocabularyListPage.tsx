import { useState, useEffect, useMemo } from 'react';
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";
import { VocabularyListCard } from "@features/vocabulary/components/VocabularyListCard.tsx";
import { vocabularyApi, type DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";
import { BackButton } from "@/shared/ui/back-button";
import { CreateButton } from "@/shared/ui/create-button";
import { VocabularyEditModal } from "@features/vocabulary/components/VocabularyEditModal";
import { VocabularyListDetailModal } from "@features/vocabulary/components/VocabularyListDetailModal"

// Map backend DTO to frontend Vocabulary type
const mapDeckToVocabulary = (deck: DeckSearchResponseDto, isSubscribed: boolean = false): Vocabulary => {
  const progress = {
    current: deck.correctCount || 0,
    total: deck.totalWordCount,
  };

  return {
    id: deck.deckId,
    title: deck.deckTitle,
    creator: deck.ownerName,
    status: isSubscribed ? (deck.passed ? 'completed' : 'learning') : 'not-started',
    progress,
    score: deck.passed ? Math.round((progress.current / progress.total) * 100) : undefined,
    wordCount: deck.totalWordCount,
  };
};

export function VocabularyListPage() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [subscribedDeckIds, setSubscribedDeckIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        setIsLoading(true);

        // Fetch both available decks and subscribed decks
        const [availableDecksResponse, myDecksResponse] = await Promise.all([
          vocabularyApi.getAvailableDecks(),
          vocabularyApi.getMyDecks(),
        ]);

        // Handle both array response and object with decks property
        const availableDecks = Array.isArray(availableDecksResponse)
          ? availableDecksResponse
          : (availableDecksResponse?.decks || []);
        const myDecks = Array.isArray(myDecksResponse)
          ? myDecksResponse
          : (myDecksResponse?.decks || []);

        // Create set of subscribed deck IDs
        const subscribedIds = new Set(myDecks.map(deck => deck.deckId));
        setSubscribedDeckIds(subscribedIds);

        // Map decks to vocabulary format
        const mappedVocabs = availableDecks.map(deck =>
          mapDeckToVocabulary(deck, subscribedIds.has(deck.deckId))
        );
        setVocabularies(mappedVocabs);
      } catch (err) {
        console.error('Failed to fetch decks:', err);
        setError('단어장을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDecks();
  }, []);

  const handleClick = (id: string) => {
    const target = vocabularies.find(v => v.id === id);
    if (target) setSelectedVocab(target);
  };

  const handleCloseModal = () => {
    setSelectedVocab(null);
  };

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleGoCreate = () => {
    setIsEditModalOpen(true);
  };

  const handleGoBack = () => {
    navigate('/app/vocabulary');
  };

  const handleSubscribe = async (deckId: string) => {
    try {
      await vocabularyApi.subscribeDeck(deckId);

      // Update local state
      setSubscribedDeckIds(prev => new Set(prev).add(deckId));
      setVocabularies(prev =>
        prev.map(vocab =>
          vocab.id === deckId
            ? { ...vocab, status: 'learning' as const }
            : vocab
        )
      );
    } catch (err) {
      console.error('Failed to subscribe deck:', err);
      alert('단어장 구독에 실패했습니다.');
    }
  };

  const handleUnsubscribe = async (deckId: string) => {
    try {
      await vocabularyApi.unsubscribeDeck(deckId);

      // Update local state
      setSubscribedDeckIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(deckId);
        return newSet;
      });
      setVocabularies(prev =>
        prev.map(vocab =>
          vocab.id === deckId
            ? { ...vocab, status: 'not-started' as const }
            : vocab
        )
      );
    } catch (err) {
      console.error('Failed to unsubscribe deck:', err);
      alert('단어장 구독 취소에 실패했습니다.');
    }
  };

  const filteredData = useMemo(() => {
    return vocabularies.filter((vocab) =>
      vocab.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, vocabularies]);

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
        <div className="flex items-start gap-3">
          <BackButton onClick={() => navigate(-1)} />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-10">전체 단어장</h1>
            <p className="text-gray-600">나의 단어장에 새로운 단어장을 추가해 보세요.</p>
          </div>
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
          <CreateButton onClick={handleGoCreate} />

        </div>
      </div>

      {/* 리스트 그리드 */}
      {filteredData.length > 0 ? (
        <div className="grid gap-x-6 gap-y-12 justify-start [grid-template-columns:repeat(auto-fit,240px)] pb-10">
          {filteredData.map((vocab) => (
            <VocabularyListCard
              key={vocab.id}
              data={vocab}
              onClick={handleClick}
              isSubscribed={subscribedDeckIds.has(vocab.id)}
              onSubscribe={() => handleSubscribe(vocab.id)}
              onUnsubscribe={() => handleUnsubscribe(vocab.id)}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400">
          <p className="text-lg font-medium">검색 결과가 없습니다.</p>
          <p className="text-sm">다른 키워드로 검색해 보세요.</p>
        </div>
      )}

      {/* 모달 조건부 렌더링 */}
      {selectedVocab && (
        <VocabularyListDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
          isSubscribed={subscribedDeckIds.has(selectedVocab.id)}
          onSubscribe={() => handleSubscribe(selectedVocab.id)}
          onUnsubscribe={() => handleUnsubscribe(selectedVocab.id)}
        />
      )}

      {isEditModalOpen && (
        <VocabularyEditModal
          mode="create"
          onSave={(words) => {
            console.log("생성 단어:", words);
          }}
          onClose={() => setIsEditModalOpen(false)}
          onSuccess={() => {
            navigate('/app/vocabulary');
          }}
        />
      )}

      {isEditModalOpen && (
        <VocabularyEditModal
          mode="create"
          onSave={(words) => {
            console.log("생성 단어:", words);
          }}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}

    </div>
  );
}
