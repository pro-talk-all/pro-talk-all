import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import {
  vocabularyApi,
  type WordSearchResponseDto,
  type DeckUpdateRequestDto,
  type AdminDeckUpdateRequestDto,
  type DeckCreateRequestDto,
} from "@/features/vocabulary/api/vocabularyApi";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { useVocabularyStore } from "../model/useVocabularyStore"; // Import useVocabularyStore

interface VocabularyEditModalProps {
  mode: "create" | "edit";
  subscriptionId?: string; // For user edits
  deckId?: string | null;      // For admin edits (company/service decks)
  isAdmin?: boolean;         // Flag to indicate admin context
  deckType?: "MY" | "SHARED" | "SERVICE" | "COMPANY"; // To determine if deckReqStudyCount is applicable
  onClose: () => void;
  onSuccess?: () => void;
}

export function VocabularyEditModal({
  mode,
  subscriptionId,
  deckId,
  isAdmin = false,
  deckType = "MY", // Default to MY if not provided
  onClose,
  onSuccess,
}: VocabularyEditModalProps) {
  const { userInfo } = useAuthStore();
  const { touchDeck } = useVocabularyStore(); // Get touchDeck from store

  const [deckTitle, setDeckTitle] = useState("");
  const [deckReqStudyCount, setDeckReqStudyCount] = useState<number | undefined>(undefined); // For company decks
  const [myWords, setMyWords] = useState<WordSearchResponseDto[]>([]);
  const [initialWordIds, setInitialWordIds] = useState<Set<number>>(new Set());

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<WordSearchResponseDto[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // 1. Initial data loading for "edit" mode
  useEffect(() => {
    const fetchInitialData = async () => {
      if (mode !== "edit") return;

      try {
        let data;
        if (isAdmin && deckId) {
          data = await vocabularyApi.getAdminDeckEditInfo(deckId);
        } else if (!isAdmin && subscriptionId) {
          data = await vocabularyApi.getDeckEditInfo(subscriptionId);
        }

        if (data) {
          setDeckTitle(data.deckTitle);
          setMyWords(data.inDeck);
          setInitialWordIds(new Set(data.inDeck.map(w => w.wordId)));
          if (data.deckReqStudyCount) {
            setDeckReqStudyCount(data.deckReqStudyCount);
          }
          // For user edits, we need the actual deckId to call touchDeck later
          // DeckEditResponseDto now includes deckId
          if (!isAdmin && data.deckId) {
            // No direct state for this. If needed, can store in a ref or a new state.
            // For now, will pass data.deckId directly to touchDeck in handleSave
            // Or store it in a local variable that is accessible in handleSave.
            // Let's create a state for it, as it's cleaner.
            // Oh, but the DeckEditResponseDto from backend has deckId, so data.deckId is always available.
            // This is actually fine.
          }
        }
      } catch (error) {
        console.error("단어장 정보 로드 실패", error);
        toast.error("단어장 정보를 불러올 수 없습니다.");
        onClose();
      }
    };
    fetchInitialData();
  }, [mode, subscriptionId, deckId, isAdmin, onClose]); // Adding deckId, isAdmin to dependency array

  // 2. Word search
  useEffect(() => {
    const search = async () => {
      try {
        const words = await vocabularyApi.searchWords(searchTerm);
        setSearchResults(words);
      } catch (error) {
        console.error("단어 검색 실패", error);
      }
    };

    const timer = setTimeout(() => {
      search();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 3. Filter search results (exclude already added words)
  const filteredSearchResults = useMemo(() => {
    const myWordIds = new Set(myWords.map(w => w.wordId));
    return searchResults.filter(
      (result) => !myWordIds.has(result.wordId)
    );
  }, [searchResults, myWords]);

  const handleAddWord = (word: WordSearchResponseDto) => {
    setMyWords((prev) => [...prev, word]);
  };

  const handleRemoveWord = (wordId: number) => {
    setMyWords((prev) => prev.filter((w) => w.wordId !== wordId));
  };

  // Save handler
  const handleSave = async () => {
    if (!deckTitle.trim()) {
      toast.error("단어장 제목을 입력해주세요.");
      return;
    }
    if (myWords.length === 0) {
      toast.error("최소 1개 이상의 단어를 추가해주세요.");
      return;
    }

    try {
      const wordIds = myWords.map(w => w.wordId);

      if (isAdmin) {
        // Admin Logic (create/edit for company/service decks)
        if (mode === "create") {
          const requestDto: DeckCreateRequestDto = {
            deckTitle: deckTitle,
            wordIds: wordIds,
            // Only send deckReqStudyCount if it's a company deck and a valid number
            deckReqStudyCount: deckType === "COMPANY" || deckType === "SHARED" ? (deckReqStudyCount && deckReqStudyCount > 0 ? deckReqStudyCount : undefined) : undefined,
          };
          await vocabularyApi.createDeck(requestDto);
          toast.success("단어장이 성공적으로 생성되었습니다.");
        } else if (mode === "edit" && deckId) {
          const requestDto: AdminDeckUpdateRequestDto = {
            deckTitle: deckTitle,
            wordIds: wordIds,
          };
          await vocabularyApi.updateAdminDeck(deckId, requestDto);
          touchDeck(deckId); // Bump version for admin edits
          toast.success("단어장이 수정되었습니다.");
        }
      } else {
        // User Logic
        if (mode === "create") {
          const requestDto: DeckCreateRequestDto = {
            deckTitle: deckTitle,
            wordIds: wordIds,
            // User-created decks do not have deckReqStudyCount
          };
          const createRes = await vocabularyApi.createDeck(requestDto); // Regular users can create their own personal decks

          if (createRes && createRes.deckId) {
            await vocabularyApi.subscribeDeck(createRes.deckId); // Auto-subscribe after creation
            toast.success("단어장이 성공적으로 생성되고 나의 단어장에 추가되었습니다.");
          } else {
            toast.success("단어장이 생성되었습니다.");
          }
        } else if (mode === "edit" && subscriptionId) {
          const hasChanges =
            wordIds.length !== initialWordIds.size ||
            !wordIds.every(id => initialWordIds.has(id));

          if (hasChanges) {
            const requestDto: DeckUpdateRequestDto = { wordIds };
            const fetchedData = await vocabularyApi.getDeckEditInfo(subscriptionId); // Refetch to get deckId
            await vocabularyApi.updateDeckWords(subscriptionId, requestDto);
            if (fetchedData && fetchedData.deckId) { // Check if deckId is available
              touchDeck(fetchedData.deckId); // Bump version for user edits
            }
            toast.success("단어장이 수정되었습니다.");
          } else {
            toast.info("변경사항이 없어 저장하지 않았습니다.");
          }
        }
      }

      onSuccess?.();
      onClose();

    } catch (error) {
      console.error("저장 실패", error);
      toast.error("작업 처리에 실패했습니다.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-gray-50 w-full max-w-[1000px] h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">

        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-gray-100 flex justify-between items-center shrink-0">
          <h2 className="text-lg font-bold text-gray-500">
            {mode === "edit" ? "단어장 내용 수정" : "새 단어장 만들기"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 flex flex-col p-6 gap-6">

          {/* 1. 단어장 제목 입력 */}
          <div className="shrink-0 px-2">
            <input
              type="text"
              value={deckTitle}
              onChange={(e) => setDeckTitle(e.target.value)}
              placeholder={isAdmin ? "단어장 제목을 입력하세요" : "단어장 제목"}
              className={`w-full text-3xl font-black bg-transparent border-b-2 py-2 focus:outline-none placeholder:text-gray-300 transition-colors text-gray-900 ${
                isAdmin ? "border-gray-200 focus:border-blue-500" : "border-transparent"
              }`}
              readOnly={mode === "edit" && !isAdmin} // Title is always editable in create mode, only editable by admins in edit mode
              autoFocus={mode === 'create'}
            />
          </div>

          {/* 2. 필수 학습 단어 개수 입력 (기업 단어장용) */}
          {isAdmin && (deckType === "COMPANY" || deckType === "SHARED") && (
            <div className="shrink-0 px-2">
              <input
                type="number"
                value={deckReqStudyCount !== undefined ? deckReqStudyCount : ''}
                onChange={(e) => setDeckReqStudyCount(e.target.value ? Number(e.target.value) : undefined)}
                placeholder="필수 학습 단어 개수를 입력하세요 (기업 단어장)"
                className="w-full text-base font-bold bg-transparent border-b border-gray-200 py-2 focus:border-blue-500 focus:outline-none placeholder:text-gray-300 transition-colors text-gray-900"
              />
            </div>
          )}

          {/* 3. 단어 선택 영역 (Grid) */}
          <div className="flex-1 min-h-0 grid grid-cols-[1fr_auto_1fr] gap-4">

            {/* 좌측: 검색 영역 */}
            <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-3 border-b border-gray-100 bg-gray-50/50">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="추가할 단어 검색..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
                  />
                  <svg className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {isSearching ? (
                  <div className="text-center py-10 text-gray-400 text-sm">검색 중...</div>
                ) : (
                  filteredSearchResults.map((word) => (
                    <div key={word.wordId} className="flex justify-between items-center p-3 hover:bg-blue-50 rounded-lg group transition-colors border border-transparent hover:border-blue-100 cursor-default">
                      <div className="min-w-0 flex-1 mr-3">
                        <div className="font-bold text-gray-800 text-sm">{word.wordTerm}</div>
                        <div className="text-xs text-gray-500 truncate">{word.wordDescription}</div>
                      </div>
                      <button
                        onClick={() => handleAddWord(word)}
                        className="shrink-0 p-1.5 bg-white text-blue-600 border border-blue-100 rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
                        title="추가"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                      </button>
                    </div>
                  ))
                )}
                {!isSearching && filteredSearchResults.length === 0 && (
                  <div className="py-10 text-center text-gray-400 text-sm">결과 없음</div>
                )}
              </div>
            </div>

            {/* 중앙 화살표 */}
            <div className="flex flex-col justify-center items-center">
              <div className="bg-white p-2 rounded-full shadow-sm text-gray-300 border border-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </div>
            </div>

            {/* 우측: 내 단어장 */}
            <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-blue-100 ring-2 ring-blue-50/50 overflow-hidden">
              <div className="p-3 border-b border-blue-50 bg-blue-50/30 flex justify-between items-center h-[54px]">
                <h3 className="font-bold text-gray-700 text-sm ml-1">저장될 단어 목록</h3>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-md">{myWords.length}개</span>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-blue-50/10">
                {myWords.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm gap-2 opacity-60">
                    <span>단어를 추가해주세요</span>
                  </div>
                ) : (
                  myWords.map((word) => (
                    <div key={word.wordId} className="flex justify-between items-center p-3 bg-white border border-gray-100 rounded-lg hover:border-red-200 hover:bg-red-50 group transition-all shadow-sm">
                      <div className="min-w-0 flex-1 mr-3">
                        <div className="font-bold text-gray-800 text-sm">{word.wordTerm}</div>
                        <div className="text-xs text-gray-500 truncate">{word.wordDescription}</div>
                      </div>
                      <button
                        onClick={() => handleRemoveWord(word.wordId)}
                        className="shrink-0 p-1.5 text-gray-300 hover:text-red-500 hover:bg-white rounded-lg transition-colors"
                        title="제거"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 bg-white flex justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors text-sm"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 text-sm"
          >
            {mode === "edit" ? "수정 완료" : "단어장 생성 및 구독"}
          </button>
        </div>
      </div>
    </div>
  );
}