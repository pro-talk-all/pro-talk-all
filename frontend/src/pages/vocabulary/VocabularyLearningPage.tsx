import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { VocabularyLearningCard } from "@features/vocabulary/components/VocabularyLearningCard.tsx";
import { BackButton } from "@components/ui/back-button";
import { PrevButton } from "@components/ui/prev-button";
import { NextButton } from "@components/ui/next-button";
import { ProgressBar } from "@components/ui/progress-bar";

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
    <div className="h-full flex flex-col relative">
      {/* 페이지 타이틀 */}
      <div className="flex justify-between items-start gap-4 mb-8">
        <h1 className="text-2xl font-black text-gray-900">단어 학습</h1>
        <BackButton />
      </div>

      {/* 메인 학습 영역 */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-7xl mx-auto flex items-center gap-8">
          {/* 이전 버튼 */}
          <PrevButton
            onClick={handlePrev}
            disabled={currentIndex === 0}
          />

          {/* 단어 카드 */}
          <div className="flex-1 flex justify-center">
            <VocabularyLearningCard
              wordData={words[currentIndex]}
              isFinished={isFinished}
              onGoToTest={() => navigate(`/app/vocabulary/test`, { state: { vocabId: location.state?.vocabId } })}
            />
          </div>

          {/* 다음 버튼 */}
            <NextButton
              onClick={handleNext}
              disabled={currentIndex === words.length}
            />
        </div>



      </div>

      {/* 진행도 */}
      <div className="max-w-sm mx-auto w-full mt-12 space-y-3">

        <ProgressBar current={currentIndex + 1} total={words.length} isFinished={isFinished} />

      </div>
    </div>
  );

};


