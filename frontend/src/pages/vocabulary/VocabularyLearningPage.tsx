import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { VocabularyLearningCard } from "@features/vocabulary/components/VocabularyLearningCard.tsx";

export interface WordItem {
  id: number;
  word: string;
  meaning: string;
  example?: string;
}

const DUMMY_LEARNING_WORDS: WordItem[] = Array.from({ length: 10 }, (_,i) => ({
  id: i,
  word: `단어 테스트 ${i + 1}`,
  meaning: `단어 뜻에 대한 설명입니다 입니다 입니다. ${i + 1}`,
  example: `해당 단어에 대한 예시문 입니다 해당 단어에 대한 예시문 입니다`,
}));

export function VocabularyLearningPage() {

  const location = useLocation();
  const navigate = useNavigate();

  const words: WordItem[] = location.state?.words || DUMMY_LEARNING_WORDS;
  const [currentIndex, setCurrentIndex] = useState(0);

  //학습 완료 여부 확인
  const isFinished = currentIndex >= words.length;

  const progress = isFinished ? 100 : ((currentIndex + 1) / words.length) * 100;

  //네비게이션 핸들러
  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const handleNext = () => {
    if (currentIndex < words.length) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-8 relative overflow-hidden">
      {/* 페이지 타이틀 */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white rounded-full transition-colors cursor-pointer text-gray-400 hover:text-gray-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-2xl font-black text-gray-900">단어 학습</h1>

      </div>

      {/* 메인 학습 영역 */}
      <div className="flex-1 flex items-center justify-center relative max-w-5xl mx-auto w-full">

        {/* 이전 버튼 */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`absolute left-0 z-10 rounded-full bg-white shadow-lg border border-gray-100 transition-all cursor-pointer
          ${currentIndex === 0 ? "opacity-20 cursor-not-allowed" : "hover:scale-110 hover:text-blue-600 text-gray-400"}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* 단어 카드 */}
        <VocabularyLearningCard
          wordData={words[currentIndex]}
          isFinished={isFinished}
          onGoToTest={() => navigate(`/app/vocabulary/test`, { state: { vocabId: location.state?.vocabId } })}
        />

        {/* 다음 버튼 */}
        {!isFinished && (
          <button
            onClick={handleNext}
            className="absolute right-0 z-10 p-4 rounded-full bg-white shadow-lg border border-gray-100 transition-all cursor-pointer hover:scale-110 hover:text-blue-600 text-gray-400"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

      </div>

      {/* 진행도 */}
      <div className="max-w-sm mx-auto w-full mt-12 space-y-3">

        <div className="flex justify-between items-end px-1">
          <span className="text-sm font-bold text-gray-400 uppercase tracking-tighter">진행도</span>
          <span className="text-lg font-black text-blue-600">
            {isFinished ? words.length : currentIndex + 1}
            <span className="text-gray-300 font-medium">/ {words.length}</span>
          </span>
        </div>

        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-500 ease-out shadow-[0_0_12px_rgba(37,99,235,0.4)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );

};


