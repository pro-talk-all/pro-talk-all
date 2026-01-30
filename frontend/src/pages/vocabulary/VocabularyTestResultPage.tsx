import { useLocation, useNavigate } from "react-router-dom";
import { useMemo } from "react";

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
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full">

        {/* 상단 타이틀 */}
        <h1 className="text-3xl font-black text-gray-900 mb-8">테스트 결과</h1>

        {/* 점수 & 총평 */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          {/* 점수 박스 */}
          <div className="flex-1 bg-white p-8 rounded-3xl shadow-sm border-gray-100 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
            <span className="text-gray-400 font-bold text-sm mb-2 uppercase tracking-tighter">총점</span>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-black text-blue-600">{result.score}</span>
              <span className="text-gray-300 font-bold text-xl">/ 100</span>
            </div>
            <p className="mt-4 text-gray-500 font-medium">
              <span className="text-gray-900 font-bold">{result.correctCount}</span> / {result.total}
            </p>
          </div>

          {/* 총평 */}
          <div className="flex-[2] bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gray-800 mb-3">총평</h3>
            <p className="text-lg text-gray-600 leading-relaxed font-medium">
              {result.feedback}
            </p>
          </div>
        </div>

        {/* 틀린 단어 보여주는 영역 */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">틀린 단어</h3>
            <span className="text-sm font-bold text-red-500 bg-red-50 px-3 py-1 rounded-full">
              {result.wrongWords.length}개 틀렸습니다
            </span>
          </div>

          <div className="divide-y divide-gray-50">
            {result.wrongWords.length > 0 ? (
              result.wrongWords.map((item, idx) => (
                <div key={idx} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  {/* 단어와 뜻 */}
                  <span className="text-xl font-bold text-gray-900">{item.word}</span>
                  <span className="text-gray-500 font-medium">{item.meaning}</span>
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
            onClick={() => navigate('/app/vocabulary')}
            className="flex-1 py-4 bg-white border-2 border-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-50 transition-all cursor-pointer"
          >
            목록으로
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all cursor-pointer"
          >
            다시 테스트하기
          </button>
        </div>


      </div>

    </div>
  )

}
