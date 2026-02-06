import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import { vocabularyApi, type WordSearchResponseDto, type DeckUpdateRequestDto, type AdminDeckUpdateRequestDto } from "@/features/vocabulary/api/vocabularyApi";

interface VocabularyEditModalProps {
  mode: "create" | "edit" | "admin-edit";
  subscriptionId?: string; // 수정 모드 전용 (vocab.subId)
  deckId?: string; // 관리자 수정 모드 전용
  showRequiredCount?: boolean; // 기업 관리자 필수 학습 단어 수 표시
  onClose: () => void;
  onSuccess?: () => void; // 생성 완료 시 이동 or 수정 완료 시 리로드
  onSave?: (words: WordSearchResponseDto[]) => void;
}

export function VocabularyEditModal({ mode, subscriptionId, deckId, showRequiredCount, onClose, onSuccess, onSave }: VocabularyEditModalProps) {
  const [deckTitle, setDeckTitle] = useState("");
  const [deckReqStudyCount, setDeckReqStudyCount] = useState<number | undefined>(undefined);
  // 현재 담은 단어 (초기값 빈 배열)
  const [myWords, setMyWords] = useState<WordSearchResponseDto[]>([]);
  // 수정용 초기 단어 ID 저장 (Diff 계산용)
  const [initialWordIds, setInitialWordIds] = useState<Set<number>>(new Set());

  // 검색어 상태 관리
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<WordSearchResponseDto[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // 1. 초기 데이터 로드 (수정 모드일 때만)
  useEffect(() => {
    const fetchInitialData = async () => {
      if (mode === "edit" && subscriptionId) {
        try {
          const data = await vocabularyApi.getDeckEditInfo(subscriptionId);
          if (data) {
            setDeckTitle(data.deckTitle);
            setMyWords(data.inDeck);
            // Diff 계산을 위해 초기 ID 저장
            setInitialWordIds(new Set(data.inDeck.map(w => w.wordId)));
          }
        } catch (error) {
          console.error("단어장 정보 로드 실패", error);
          toast.error("단어장 정보를 불러올 수 없습니다.");
          onClose();
        }
      }

      if (mode === "admin-edit" && deckId) {
        try {
          const data = await vocabularyApi.getAdminDeckEditInfo(deckId);
          if (data) {
            setDeckTitle(data.deckTitle);
            setMyWords(data.inDeck);
            setInitialWordIds(new Set(data.inDeck.map(w => w.wordId)));
            setDeckReqStudyCount(data.deckReqStudyCount);
          }
        } catch (error) {
          console.error("관리자 단어장 정보 로드 실패", error);
          toast.error("단어장 정보를 불러올 수 없습니다.");
          onClose();
        }
      }
    };
    fetchInitialData();
  }, [mode, subscriptionId, deckId, onClose]);

  // 2. 단어 검색
  useEffect(() => {
    const search = async () => {
      try {
        setIsSearching(true);
        const words = await vocabularyApi.searchWords(searchTerm);
        setSearchResults(words);
      } catch (error) {
        console.error("단어 검색 실패", error);
      } finally {
        setIsSearching(false);
      }
    };

    const timer = setTimeout(() => {
      search();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 3. 검색 결과 필터링 (이미 추가된 단어 제외)
  const filteredSearchResults = useMemo(() => {
    return searchResults.filter(
      (result) => !myWords.some((my) => my.wordId === result.wordId)
    );
  }, [searchResults, myWords]);

  const handleAddWord = (word: WordSearchResponseDto) => {
    setMyWords((prev) => [...prev, word]);
  };

  const handleRemoveWord = (wordId: number) => {
    setMyWords((prev) => prev.filter((w) => w.wordId !== wordId));
  };

  // 저장 핸들러
  const handleSave = async () => {
    if (!deckTitle.trim()) {
      toast.error("단어장 제목을 입력해주세요.");
      return;
    }
    if (myWords.length === 0) {
      toast.error("최소 1개 이상의 단어를 추가해주세요.");
      return;
    }
    if (showRequiredCount) {
      if (deckReqStudyCount === undefined || Number.isNaN(deckReqStudyCount)) {
        toast.error("필수 학습 단어 수를 입력해주세요.");
        return;
      }
      if (deckReqStudyCount < 1) {
        toast.error("필수 학습 단어 수는 1 이상이어야 합니다.");
        return;
      }
      if (deckReqStudyCount > myWords.length) {
        toast.error("필수 학습 단어 수는 단어 개수보다 클 수 없습니다.");
        return;
      }
    }

    try {
      if (mode === "create") {
        // [1] 단어장 생성
        const requestDto = {
          deckTitle: deckTitle,
          wordIds: myWords.map(w => w.wordId),
          ...(showRequiredCount ? { deckReqStudyCount: deckReqStudyCount } : {}),
        };
        const createRes = await vocabularyApi.createDeck(requestDto);

        // [2] 생성된 단어장 ID로 자동 구독
        if (createRes && createRes.deckId) {
          await vocabularyApi.subscribeDeck(createRes.deckId);
          toast.success("단어장이 생성되고 나의 단어장에 추가되었습니다.");
        } else {
          toast.success("단어장이 생성되었습니다.");
        }

      } else if (mode === "edit") {
        // [수정 모드]
        if (!subscriptionId) return;
        const requestDto: DeckUpdateRequestDto = {
          deckTitle: deckTitle,
          wordIds: myWords.map(w => w.wordId),
        };

        await vocabularyApi.updateDeckWords(subscriptionId, requestDto);
        toast.success("단어장이 수정되었습니다.");
      } else if (mode === "admin-edit") {
        if (!deckId) return;
        const requestDto: AdminDeckUpdateRequestDto = {
          deckTitle: deckTitle,
          wordIds: myWords.map(w => w.wordId),
          deckReqStudyCount: deckReqStudyCount,
        };

        await vocabularyApi.updateAdminDeck(deckId, requestDto);
        toast.success("단어장이 수정되었습니다.");
      }

      // 성공 콜백 실행 (페이지 이동 또는 리로드)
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

        {/* 헤더 */}
        <div className="px-6 py-4 bg-white border-b border-gray-100 flex justify-between items-center shrink-0">
          <h2 className="text-lg font-bold text-gray-500">
            {mode === "edit" || mode === "admin-edit" ? "단어장 내용 수정" : "새 단어장 만들기"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* 본문 */}
        <div className="flex-1 min-h-0 flex flex-col p-6 gap-6">

          {/* 1. 단어장 제목 입력 (생성/수정 모두 Input 형태 유지) */}
          <div className="shrink-0 px-2">
            <input
              type="text"
              value={deckTitle}
              onChange={(e) => setDeckTitle(e.target.value)}
              placeholder="단어장 제목을 입력하세요"
              className="w-full text-3xl font-black bg-transparent border-b-2 border-gray-200 py-2 focus:border-p-blue-primary focus:outline-none placeholder:text-gray-300 transition-colors text-gray-900"
              autoFocus={mode === 'create'} // 생성 모드일 때만 자동 포커스
            />
          </div>

          {/* 2. 단어 선택 영역 (Grid) */}
          <div className="flex-1 min-h-0 grid grid-cols-[1fr_auto_1fr] gap-4">

            {/* 좌측: 검색 영역 */}
            <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-3 border-b border-gray-100 bg-gray-50/50 h-[52px] flex items-center">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="추가할 단어 검색..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
                  />
                  <svg className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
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
                        className="shrink-0 p-1.5 bg-white text-p-blue-primary border border-blue-100 rounded-lg hover:bg-p-blue-primary hover:text-white hover:border-p-blue-primary transition-all shadow-sm"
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
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>

            {/* 우측: 내 단어장 */}
            <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-3 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center h-[52px]">
                <h3 className="font-bold text-gray-700 text-sm ml-1">단어장 단어 목록</h3>
                <span className="bg-blue-100 text-p-blue-primary text-xs font-bold px-2 py-0.5 rounded-md">{myWords.length}개</span>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-blue-50/10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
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

        {/* 푸터 */}
        <div className="p-5 border-t border-gray-100 bg-white flex items-center justify-between gap-3 shrink-0">
          {showRequiredCount ? (
            <div className="flex items-center gap-3">
              <label className="text-sm font-bold text-gray-600">필수 학습 단어</label>
              <input
                type="number"
                min={1}
                max={myWords.length}
                value={deckReqStudyCount ?? ""}
                onChange={(e) => setDeckReqStudyCount(e.target.value === "" ? undefined : Number(e.target.value))}
                className="w-28 px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="개수"
              />
            </div>
          ) : (
            <div />
          )}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors text-sm"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-p-blue-primary text-white font-bold rounded-xl hover:bg-p-blue-primary transition-all shadow-lg text-sm"
            >
              {mode === "edit" || mode === "admin-edit" ? "수정 완료" : "단어장 생성"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


