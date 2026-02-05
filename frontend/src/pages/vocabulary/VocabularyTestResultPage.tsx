import { useLocation, useNavigate } from "react-router-dom";
import { useMemo } from "react";

import type { TestQuestion } from "@features/vocabulary/types/vocabularyTest.types.ts";
import type { VocabTestSubmitResponseDto } from "@/features/vocabulary/api/vocabTestApi";

interface WordItem {
  word: string;
  meaning: string;
}

export function VocabularyTestResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // 전달받은 데이터 추출
  const { serverResult, vocabTitle, deckId } = location.state as {
    serverResult: VocabTestSubmitResponseDto;
    vocabTitle: string;
    deckId: string;
  } || {};

  if (!serverResult) return <div>결과 데이터가 없습니다.</div>;

  const { correctCount, totalCount, wrongVocabList } = serverResult;
  const wrongVocabs =
    wrongVocabList || (serverResult as unknown as { wrongVocabs?: WordItem[] }).wrongVocabs || [];
  const score = Math.round((correctCount / totalCount) * 100);

  // 피드백 메세지
  let feedback = "기초부터 차근차근 시작해요";
  if (score === 100) feedback = "완벽합니다! 모든 단어를 마스터하셨네요.";
  else if (score >= 80) feedback = "대단해요! 거의 다 왔습니다.";
  else if (score >= 60) feedback = "잘하고 있어요! 조금만 더 복습해볼까요?";

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full">

        {/* 상단 타이틀 */}

        <div className="mb-8 flex items-start gap-3">
          <h1 className="text-2xl font-black text-gray-900 font-nexon">테스트 결과</h1>
        </div>

        {/* 점수 & 총평 */}
        <div className="flex gap-6 mb-6 w-full">
          <div className="w-2/5 flex-shrink bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-tight mb-4">총점</h3>

            <div className="flex items-end gap-6">
              <span className="text-5xl font-black text-p-blue-primary">
                {score}점
              </span>

              <span className="text-gray-500 font-medium">
                <span className="font-bold text-gray-900">
                  {correctCount}
                </span>
                / {totalCount}
              </span>
            </div>
          </div>

          {/* 총평 */}
          <div className="w-3/5 flex-shrink bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-tight mb-4">총평</h3>

            <p className="text-lg text-gray-700 font-medium leading-relaxed">
              {feedback}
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
          {wrongVocabs.length > 0 ? (
            wrongVocabs.map((item, idx) => (

              <div key={idx} className="flex justify-between items-center px-5 py-4 bg-gray-50 rounded-2xl border border-gray-100">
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
      <div className="mt-auto left-0 right-0 flex justify-center pt-6 pb-[20px] w-full">
        <div className="flex gap-4 w-full max-w-[640px] px-6 justify-center">
          <button
            onClick={() => navigate('/app/vocabulary')}
            className="min-w-[140px] py-4 bg-p-gray-4 text-gray-700 rounded-2xl font-bold hover:bg-p-gray-5 transition-all"
          >
            목록으로
          </button>
          <button
            onClick={() => navigate(`/app/vocabulary/test`, { state: { deckId, vocabTitle } })}
            className="min-w-[140px] py-4 bg-p-blue-primary text-white rounded-2xl font-bold hover:bg-p-blue-dark transition-all"
          >
            다시 테스트
          </button>
        </div>
      </div>

    </div>
  )

}
