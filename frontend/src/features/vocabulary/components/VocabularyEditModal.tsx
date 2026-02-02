import {useState, useMemo} from "react";

interface WordItem {
  id: number;
  word: string;
  meaning: string;
}

// 전체 단어 더미 데이터 (for 검색)
const MOCK_DATABASE: WordItem[] = Array.from({ length: 100 }, (_,i) => ({
  id: i+1000,
  word: `검색한 단어 ${i + 1}`,
  meaning: `검색된 단어의 뜻 ${i + 1}`,
}));

interface VocabularyEditModalProps {
  initialWords?: WordItem[];
  mode: "create" | "edit";
  onClose: () => void;
  onSave: (updatedWords: WordItem[]) => void;
}

export function VocabularyEditModal({ initialWords = [], mode, onClose, onSave}: VocabularyEditModalProps) {

  // 현재 내 단어장 상태 관리
  const [myWords, setMyWords] = useState<WordItem[]>(initialWords);

  // 검색어 상태 관리
  const [searchTerm, setSearchTerm] = useState("");

  // 검색 로직
  // 검색어가 포함된, 그리고 이미 내 단어장에 없는 단어만 필터링 실행
  const searchResults = useMemo(() => {
    if (!searchTerm) return MOCK_DATABASE.slice(0,20);
    return MOCK_DATABASE.filter(
      (item) =>
        item.word.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !myWords.some((my) => my.id === item.id) // 이미 추가된 단어 제외하는 로직
    );
  }, [searchTerm, myWords]);

  // 단어 추가 핸들러
  const handleAddWord = (wordItem: WordItem) => {
    setMyWords((prev) => [...prev, wordItem]);
  }

  // 단어 삭제 핸들러
  const handleRemoveWord = (id: number) => {
    setMyWords((prev) => prev.filter((item) => item.id !== id));
  };

  // 적용하기 버튼
  const handleApply = () => {
    console.log("백엔드로 전송될 단어 리스트::", myWords);
    onSave(myWords);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm">

      {/* 모달 컨테이너 */}
      <div className="px-6 bg-gray-100 w-[60vw] h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">

        {/* 모달 헤더 */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center shrink-0">
          <h2 className="text-xl font-bold text-gray-900"> {mode === "edit" ? "단어장 수정" : "단어장 생성"}</h2>
          <button
            onClick={onClose}
            className="py-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-gray-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 모달 본문 */}
        <div className="flex-1 min-h-0 grid grid-cols-[2fr_auto_1fr] gap-6">

          {/* 좌측 : 단어 검색 컨테이너 */}
          <div className="flex flex-col p-4 min-h-0 bg-white rounded-2xl">
            {/* 검색바 */}
            <div className="relative mb-4 shrink-0">
              <input
                type="text"
                placeholder="단어 검색"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <svg className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>

            {/* 검색 결과 리스트 */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">검색 결과</h3>
              {searchResults.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center justify-between px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl hover:bg-white hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-bold text-gray-900 w-[80px]">
                      {item.word}
                    </span>
                    <span className="text-sm text-gray-500 truncate max-w-[220px]">
                      {item.meaning}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddWord(item)}
                    className="p-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                    title="추가"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 화살표 */}
          <div className="flex items-center justify-center">
            <div className="bg-blue-100 rounded-full text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>

          {/* 우측 : 현재 단어장 컨테이너 */}
          <div className="flex flex-col p-4 min-h-0 bg-white rounded-2xl">
            <div className="mb-4 shrink-0 flex justify-between items-end h-[42px] pb-1">
              {/* 높이 맞추기 위한 여백 */}
              <h3 className="textxs font-semibold text-gray-400 uppercase tracking-wider">현재 추가된 단어</h3>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
              {myWords.length === 0 ? (
                <div className="h-full flex items-center justify-center text-gray-400 text-sm">단어가 없습니다.</div>
              ) : (
                myWords.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl"
                  >
                    {/* 단어 */}
                    <span className="font-bold text-gray-800">{item.word}</span>

                    {/* 삭제 버튼 */}
                    <button
                      onClick={() => handleRemoveWord(item.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                      title="삭제"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* 모달 푸터 */}
        <div className="p-5 flex justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
          >
            취소
          </button>
          <button
            onClick={handleApply}
            className="px-8 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors cursor-pointer"
          >
            {mode === "edit" ? "적용하기" : "생성하기"}
          </button>
        </div>
      </div>
    </div>
  );
}
