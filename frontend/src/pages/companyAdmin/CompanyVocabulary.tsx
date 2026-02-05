import { useMemo, useState, useEffect } from "react";
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { CompanyVocabularyListCard } from "@features/vocabulary/components/CompanyVocabularyListCard.tsx";
import { CreateButton } from "@/shared/ui/create-button";
import { VocabularyEditModal } from "@features/vocabulary/components/VocabularyEditModal";
import { VocabularyListDetailModal } from "@features/vocabulary/components/VocabularyListDetailModal";
import { vocabularyApi, type DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";

const mapDeckToVocabulary = (deck: DeckSearchResponseDto): Vocabulary => {
  const current = deck.correctCount || 0;
  const total = deck.totalWordCount || 0;

  return {
    id: deck.deckId,
    title: deck.deckTitle,
    creator: deck.ownerName,
    wordCount: total,
    createdAt: deck.createDate,
    status: deck.passed ? "completed" : "learning",
    progress: { current, total },
    score: deck.passed ? Math.round((current / total) * 100) : undefined,
    isCompany: deck.deckType === "SHARED",
    completionCriteria: deck.deckReqStudyCount,
  };
};

export function CompanyVocabulary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);
  const [editingDeckId, setEditingDeckId] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        setIsLoading(true);
        const response = await vocabularyApi.getAdminDecks();
        const decks = Array.isArray(response) ? response : (response?.decks || []);
        setVocabularies(
          decks
            .map(mapDeckToVocabulary)
            .sort((a, b) => {
              const aTime = a.createdAt ? Date.parse(a.createdAt) : 0;
              const bTime = b.createdAt ? Date.parse(b.createdAt) : 0;
              return bTime - aTime;
            })
        );
      } catch (err) {
        console.error("Failed to fetch admin decks:", err);
        setError("단어장을 불러오는데 실패했습니다.");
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

  const handleEdit = (id: string) => {
    setEditingDeckId(id);
    setIsEditModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedVocab(null);
  };

  const handleGoCreate = () => {
    setEditingDeckId(null);
    setIsEditModalOpen(true);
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
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-10">기업 단어장 관리</h1>
        </div>

        <div className="flex gap-3">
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

      {filteredData.length > 0 ? (
        <div className="grid gap-x-6 gap-y-12 justify-start [grid-template-columns:repeat(auto-fit,240px)] pb-10">
          {filteredData.map((vocab) => (
            <CompanyVocabularyListCard
              key={vocab.id}
              data={vocab}
              onClick={handleClick}
              onEdit={handleEdit}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400">
          <p className="text-lg font-medium">검색 결과가 없습니다.</p>
          <p className="text-sm">다른 키워드로 검색해 보세요.</p>
        </div>
      )}

      {selectedVocab && (
        <VocabularyListDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
          isSubscribed={false}
          onSubscribe={() => {}}
          onUnsubscribe={() => {}}
          onEdit={() => {
            handleCloseModal();
            handleEdit(selectedVocab.id);
          }}
        />
      )}

      {isEditModalOpen && (
        <VocabularyEditModal
          mode={editingDeckId ? "admin-edit" : "create"}
          deckId={editingDeckId ?? undefined}
          showRequiredCount
          onSave={(words) => {
            console.log("생성 단어:", words);
          }}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingDeckId(null);
          }}
          onSuccess={async () => {
            const response = await vocabularyApi.getAdminDecks();
            const decks = Array.isArray(response) ? response : (response?.decks || []);
            setVocabularies(decks.map(mapDeckToVocabulary));
          }}
        />
      )}
    </div>
  );
}
