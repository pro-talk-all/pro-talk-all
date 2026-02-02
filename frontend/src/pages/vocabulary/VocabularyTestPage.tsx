import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { TestQuestion } from "@features/vocabulary/types/vocabularyTest.types.ts";
import { BackButton } from "@components/ui/back-button";
import { PrevButton } from "@components/ui/prev-button";
import { NextButton } from "@components/ui/next-button";
import { ProgressBar } from "@components/ui/progress-bar";

// 더미데이터 //
const DUMMY_QUESTIONS: TestQuestion[] = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  questionTitle: "테스트 문제입니다 ~~ ",
  content: `문제 샘플 ${i + 1} \n 문제샘플 ${i + 1} \n 문제샘플 ${i + 1}`,
  options: [
    { id: 1, text: "오답 보기" },
    { id: 2, text: "정답인 보기" },
    { id: 3, text: "오답 보기" },
    { id: 4, text: "오답 보기" },
  ],
  correctOptionId: 2,
}));

export function VocabularyTestPage() {

  const navigate = useNavigate();
  const location = useLocation();
  const vocabTitle = location.state?.vocabTitle || "일반 단어장";

  const [questions] = useState<TestQuestion[]>(DUMMY_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 사용자가 선택한 정답들을 저장하는 state (index: 문제번호, value: 선택한 optionId)
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});

  const currentQuestion = questions[currentIndex];
  const isFinished = currentIndex >= questions.length;
  const progress = isFinished ? 100 : ((currentIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    if (currentIndex < questions.length) setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  }

  const handleSelectOption = (optionId: number) => {
    setUserAnswers(prev => ({ ...prev, [currentIndex]: optionId }));
  };

  const handleGoToResult = () => {
    navigate("/app/vocabulary/test-result", {
      state: {
        questions: questions,
        userAnswers: userAnswers,
        vocabTitle: vocabTitle
      }
    });
  };

  if (isFinished) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="bg-white p-10 rounded-3xl text-center max-w-sm w-full">
          <h2 className="text-2xl font-black mb-4">테스트 종료</h2>
          <p className="text-gray-500 mb-8">모든 문제를 풀었습니다.<br />결과를 확인해보세요!</p>
          <button
            onClick={handleGoToResult}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all"
          >
            결과 확인하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col relative">

      {/* 헤더 영역 */}
      <div className="mb-10">
        <div className="flex justify-between items-start gap-4 mb-1">
          <h1 className="text-2xl font-black text-gray-900">단어 테스트</h1>
          <BackButton />
        </div>
        <p className="text-gray-500 font-medium">{vocabTitle}</p>
      </div>

      {/* 문제 영역 */}
      <div className="flex-1 flex items-start justify-center">
        <div className="w-full max-w-7xl flex items-center gap-8">

          {/* 이전 버튼 */}
          <PrevButton
            onClick={handlePrev}
            disabled={currentIndex === 0}
          />

          {/* 문제 + 보기 */}
          <div className="flex-1 flex flex-col gap-6">

            {/* 문제 카드 */}
            <div className="bg-white p-10 rounded-3xl border border-gray-100 text-center">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-3 block">
                Q{currentIndex + 1}
              </span>
              <h2 className="text-lg text-gray-500 mb-3">
                {currentQuestion.questionTitle}
              </h2>
              <p className="text-5xl font-black text-gray-900 whitespace-pre-line">
                {currentQuestion.content}
              </p>
            </div>

            {/* 보기 영역 */}
            <div className="grid grid-cols-2 gap-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={option.id}
                  onClick={() => handleSelectOption(option.id)}
                  className={`w-full py-6 px-8 rounded-2xl border-2 transition-all flex items-center gap-4 group
                    ${userAnswers[currentIndex] === option.id ? "border-blue-600 bg-blue-50"
                      : "border-white bg-white hover:border-blue-200"}
                  `}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                      ${userAnswers[currentIndex] === option.id
                        ? "bg-blue-600 text-white"
                        : "bg-green-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600"}
                    `}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`text-lg font-bold ${userAnswers[currentIndex] === option.id ? "text-blue-700" : "text-gray-700"}`}
                  >
                    {option.text}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 다음 버튼 */}
          {!isFinished && (
            <NextButton onClick={handleNext} />
          )}

        </div>
      </div>


      {/* 4. 하단 네비게이션 & 진행도 (학습 페이지와 동일 구조) */}
      <div className="mt-auto pt-12">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full relative h-16">

          <ProgressBar current={currentIndex + 1} total={questions.length} isFinished={isFinished} />

        </div>
      </div>

    </div>
  );
};


