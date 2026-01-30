import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type {TestQuestion} from "@features/vocabulary/types/vocabularyTest.types.ts";

// 더미데이터 //
const DUMMY_QUESTIONS: TestQuestion[] = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  questionTitle: "테스트 문제입니다 ~~ ",
  content: `문제 샘플 ${i + 1} \n 문제샘플 ${i + 1} \n 문제샘플 ${i + 1}`,
  options: [
    { id: 1, text: "오답 보기" },
    { id: 2, text: "정답인 보기"},
    { id: 3, text: "오답 보기"},
    { id: 4, text: "오답 보기"},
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
    setUserAnswers(prev => ({ ...prev, [currentIndex]: optionId}));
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
      <div className="min-h-screen bg gray-50 flex items-center justify-center p-8">
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-sm w-full">
          <h2 className="text-2xl font-black mb-4">테스트 종료</h2>
          <p className="text-gray-500 mb-8">모든 문제를 풀었습니다.<br/>결과를 확인해보세요!</p>
          <button
            onClick={handleGoToResult}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            결과 확인하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-8 relative overflow-hidden">

      {/* 헤더 영역 */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-1">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-full transition-colors text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-black text-gray-900">단어 테스트</h1>
        </div>
        <p className="ml-12 text-gray-500 font-medium">{vocabTitle}</p>
      </div>

      {/* 문제 영역 */}
      <div className="flex-1 max-w-3xl mx-auto w-full flex flex-col justify-center gap-8">
        <div className="w-full bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center animate-in fade-in slide-in-from-bottom-4">
          <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-4 block">Q{currentIndex + 1}</span>
          <h2 className="text-lg text-gray-500 mb-4">{currentQuestion.questionTitle}</h2>
          <p className="text-5xl font-black text-gray-900">{currentQuestion.content}</p>
        </div>

        {/* 보기 영역 */}
        <div className="grid grid-cols-2 gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={option.id}
              onClick={() => handleSelectOption(option.id)}
              className={`w-full py-6 px-8 rounded-2xl border-2 transition-all flex items-center gap-4 group cursor-pointer
                ${userAnswers[currentIndex] === option.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-white bg-white hover:border-blue-200 shadow-sm"}`}
            >
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                ${userAnswers[currentIndex] === option.id ? "bg-blue-600 text-white" : "bg-green-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600"}`}>
                {idx + 1}
              </span>
              <span className={`text-lg font-bold ${userAnswers[currentIndex] === option.id ? "text-blue-700" : "text-gray-700"}`}>
                {option.text}
              </span>
            </button>
            ))}
        </div>
      </div>

      {/* 4. 하단 네비게이션 & 진행도 (학습 페이지와 동일 구조) */}
      <div className="mt-auto pt-12">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full relative h-16">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`p-4 rounded-full bg-white shadow-lg border border-gray-100 transition-all cursor-pointer
              ${currentIndex === 0 ? "opacity-20 cursor-not-allowed" : "hover:scale-110 hover:text-blue-600 text-gray-400"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="max-w-xs w-full space-y-2">
            <div className="flex justify-between items-end px-1">
              <span className="text-xs font-bold text-gray-400 uppercase">Progress</span>
              <span className="text-sm font-black text-blue-600">
                {isFinished ? questions.length : currentIndex + 1} <span className="text-gray-300">/ {questions.length}</span>
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <button
            onClick={handleNext}
            className="p-4 rounded-full bg-white shadow-lg border border-gray-100 transition-all cursor-pointer hover:scale-110 hover:text-blue-600 text-gray-400"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  );
};


