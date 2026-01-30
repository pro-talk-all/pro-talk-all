
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";

import {useMemo, useState} from "react";
import {VocabularyDetailModal} from "@features/vocabulary/components/VocabularyDetailModal.tsx";
import {VocabularyListCard} from "@features/vocabulary/components/VocabularyListCard.tsx";

// 목업 데이터
const MOCK_DATA: Vocabulary[] = [
  { id: '1', title: '비즈니스 영어 회화', creator: 'PROTALKALL', status: 'learning', progress: { current: 10, total: 50 }, wordCount: 50 },
  { id: '2', title: '경제 용어 마스터', creator: '경제학자', status: 'completed', progress: { current: 0, total: 30 }, wordCount: 30 },
  { id: '3', title: '필수 IT 용어 100', creator: '데브장', status: 'completed', progress: { current: 0, total: 100 }, wordCount: 100 },
  { id: '4', title: '비즈니스 영어 회화', creator: 'PROTALKALL', status: 'learning', progress: { current: 10, total: 50 }, wordCount: 50 },
  { id: '5', title: '경제 용어 마스터', creator: '경제학자', status: 'completed', progress: { current: 0, total: 30 }, wordCount: 30 },
  { id: '6', title: '필수 IT 용어 100', creator: '데브장', status: 'completed', progress: { current: 0, total: 100 }, wordCount: 100 },
  { id: '7', title: '비즈니스 영어 회화', creator: 'PROTALKALL', status: 'learning', progress: { current: 10, total: 50 }, wordCount: 50 },
  { id: '8', title: '경제 용어 마스터', creator: '경제학자', status: 'completed', progress: { current: 0, total: 30 }, wordCount: 30 },
  { id: '9', title: '필수 IT 용어 100', creator: '데브장', status: 'completed', progress: { current: 0, total: 100 }, wordCount: 100 },
  { id: '10', title: '비즈니스 영어 회화', creator: 'PROTALKALL', status: 'learning', progress: { current: 10, total: 50 }, wordCount: 50 },
  { id: '11', title: '경제 용어 마스터', creator: '경제학자', status: 'completed', progress: { current: 0, total: 30 }, wordCount: 30 },
  { id: '12', title: '필수 IT 용어 100', creator: '데브장', status: 'completed', progress: { current: 0, total: 100 }, wordCount: 100 },

];

export function VocabularyListPage() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  // 선택된 단어장의 데이터 관리하는 useState //
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);

  const handleClick = (id: string) => {
    const target = MOCK_DATA.find(v => v.id === id);
    if(target) setSelectedVocab(target);
  };

  const handleCloseModal = () => {
    setSelectedVocab(null);
  };

  const handleGoBack = () => {
    navigate('/app/vocabulary');
  };

  const filteredData = useMemo(() => {
    return MOCK_DATA.filter((vocab) =>
      vocab.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="w-full h-full p-5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-10">전체 단어장</h1>
          <p className="text-gray-600">나의 단어장에 새로운 단어장을 추가해 보세요.</p>
        </div>

        <div className="flex gap-3">
          {/* 검색창 */}
          <div className="relative">
            <input
              type="text"
              placeholder="단어장 제목 검색"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-400 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 shadow-sm transition-all"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* 돌아가기 버튼 */}
          <button
            onClick={handleGoBack}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold transition-all shadow-md cursor-pointer flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            돌아가기
          </button>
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
        <VocabularyDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
}

