import { useLocation, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { BackButton } from "@components/ui/back-button";

import type { TestQuestion } from "@features/vocabulary/types/vocabularyTest.types.ts";

interface  WordItem {
  word: string;
  meaning: string;
}

export function VocabularyTestResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { questions, userAnswers } = (location.state as {
    questions: TestQuestion[];
    userAnswers: Record<number, number>;
  }) || { questions: [], userAnswers: {} };

  const result = useMemo(() => {
    const total = questions.length;
    if (total === 0) return { score: 0, correctCount: 0, wrongWords: [] };

    let correctCount = 0;
    const wrongWords: WordItem[] = [];

    questions.forEach((q, index) => {
      if (userAnswers[index] === q.correctOptionId) {
        correctCount++;
      } else {
        wrongWords.push({
          word: q.content,
          meaning: q.options.find(opt => opt.id === q.correctOptionId)?.text || "정보없음"
        });
      }
    });

    const score = Math.round((correctCount / total) * 100);

    // 점수대별 총평 메세지 설정
    let feedback = "";

    if (score === 100) feedback = "완벽합니다!";
    else if (score >= 80) feedback = "대단해요!";
    else if (score >= 60) feedback = "잘하고 있어요!";
    else if (score >= 40) feedback = "조금 더 노력이 필요해요!";
    else feedback = "기초부터 차근차근 시작해요";

    return { score, correctCount, total, feedback, wrongWords };

  }, [questions, userAnswers]);

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full">

        {/* 상단 타이틀 */}

        <div className="mb-10 flex justify-between items-start gap-4 mb-1">
          <h1 className="text-2xl font-black text-gray-900">테스트 결과</h1>
          <BackButton />
        </div>

        {/* 점수 & 총평 */}
        <div className="flex gap-6 mb-6 w-full">
          <div className="w-2/5 flex-shrink bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-tight mb-4">총점</h3>

            <div className="flex items-end gap-6">
            <span className="text-5xl font-black text-blue-600">
              {result.score}점
            </span>

              <span className="text-gray-500 font-medium">
              <span className="font-bold text-gray-900">
                {result.correctCount}
              </span>
              / {result.total}
            </span>
            </div>
          </div>

          {/* 총평 */}
          <div className="w-3/5 flex-shrink bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-tight mb-4">총평</h3>

            <p className="text-lg text-gray-700 font-medium leading-relaxed">
              {result.feedback}
            </p>
          </div>
        </div>

      </div>

        {/* 틀린 단어 보여주는 영역 */}
        <div className="w-full bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
            <h3 className="font-bold text-gray-800">틀린 단어</h3>
          </div>

          <div className="p-4 space-y-3 max-h-[320px] overflow-y-auto px-4 py-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
            {result.wrongWords.length > 0 ? (
              result.wrongWords.map((item, idx) => (
                <div>
                  <div key={idx} className="flex justify-between items-center px-5 py-4 bg-gray-50 rounded-2xl border border-gray-100">
                    {/* 단어와 뜻 */}
                    <span className="text-xl font-bold text-gray-900">{item.word}</span>
                    <span className="text-gray-500 font-medium">{item.meaning}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-20 text-center text-gray-400 font-medium">
                틀린 단어가 없습니다.
              </div>
            )}
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="mt-10 flex gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-full max-w-[420px] mt-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all"
          >
            다시 테스트하기
          </button>
        </div>

    </div>
  )

}
