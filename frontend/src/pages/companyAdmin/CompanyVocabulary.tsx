import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";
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
          <div className="flex items-center gap-3 ">
              <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-p-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
              </div>
              <h1 className="font-nexon text-2xl font-bold text-p-black">기업단어장 관리</h1>
          </div>

        <div className="flex gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="단어장 제목 검색"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 pl-4 pr-10 py-2 rounded-lg border-none bg-white shadow-custom text-sm focus:ring-2 focus:ring-primary placeholder-gray-400"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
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


