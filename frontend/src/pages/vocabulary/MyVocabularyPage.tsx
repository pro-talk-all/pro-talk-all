
import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";
import { VocabularyCard } from "@features/vocabulary/components/VocabularyCard.tsx";
import { AddVocabularyCard } from "@features/vocabulary/components/AddVocabularyCard.tsx";
import {useState} from "react";
import {VocabularyDetailModal} from "@features/vocabulary/components/VocabularyDetailModal.tsx";

// 목업 데이터
const MOCK_DATA: Vocabulary[] = [
  {
    id: '1',
    title: '사회생활 기초용어 1',
    creator: 'PROTALKALL',
    status: 'learning',
    progress: { current: 10, total: 50 },
    wordCount: 50,
    isCompany: true,
    completionCriteria:30,
  },
  {
    id: '2',
    title: '사회생활 기초용어 1',
    creator: 'PROTALKALL',
    status: 'learning',
    progress: { current: 20, total: 50 },
    wordCount: 50,
    isCompany: false,
    completionCriteria:30,
  },
  {
    id: '3',
    title: '사회생활 기초용어 1',
    creator: 'PROTALKALL',
    status: 'learning',
    progress: { current: 20, total: 50 },
    wordCount: 50,
    isCompany: true,
    completionCriteria:30,
  },
  {
    id: '4',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'learning',
    progress: { current: 10, total: 50 },
    wordCount: 50,
    isCompany: true,
    completionCriteria:30,
  },
  {
    id: '5',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 100,
    wordCount: 50,
    isCompany: true,
    completionCriteria:30,
  },
  {
    id: '6',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: true,
    completionCriteria:30,
  },
  {
    id: '7',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: true,
    completionCriteria:30,
  },
  {
    id: '8',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: false,
    completionCriteria:30,
  },
  {
    id: '9',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: false,
    completionCriteria:30,
  },
  {
    id: '10',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: false,
    completionCriteria:30,
  },
  {
    id: '11',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: false,
    completionCriteria:30,
  },
  {
    id: '12',
    title: '사회생활 기초용어 1',
    creator: '홍길동',
    status: 'completed',
    progress: { current: 50, total: 50 },
    score: 92,
    wordCount: 50,
    isCompany: false,
    completionCriteria:10,
  },

];

export function MyVocabularyPage() {
  const navigate = useNavigate();

  // 선택된 단어장의 데이터 관리하는 useState //
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);

  const handleClick = (id: string) => {
    const target = MOCK_DATA.find(v => v.id === id);
    if(target) setSelectedVocab(target);
  };

  const handleCloseModal = () => {
    setSelectedVocab(null);
  };

  const handleGoToAllVocab = () => {
    navigate('/app/vocabulary/all');
  };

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
        {MOCK_DATA.map((vocab) => (
          <VocabularyCard key={vocab.id} data={vocab} onClick={handleClick}/>
        ))}
        <AddVocabularyCard onClick={handleGoToAllVocab} />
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

