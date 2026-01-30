import type {WordItem} from "@pages/vocabulary/VocabularyLearningPage.tsx";


interface  VocabularyLearningCardProps {
  wordData: WordItem | undefined;
  isFinished: boolean;
  onGoToTest: () => void;
}

export function VocabularyLearningCard({ wordData, isFinished, onGoToTest }: VocabularyLearningCardProps) {

  //학습 완료 시//
  if (isFinished) {
    return (
      <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center justify-center p-8 animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#16a34a" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">학습을 완료했습니다</h2>
        <p className="text-gray-500 text-center mb-10">오늘 학습한 단어를 테스트로 <br/>확인해볼까요?</p>

        <button
          onClick={onGoToTest}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 cursor-pointer active:scale-95"
        >
          테스트하기
        </button>
      </div>
    );
  }

  if (!wordData) return null;

  return (
    <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* 카드 구성 */}

      {/* 단어 */}
      <div className="flex-1 flex items-center justify-center border-b border-gray-100">
        <h2 className="text-4xl font-black text-blue-600 tracking-tight">
          {wordData.word}
        </h2>
      </div>

      {/* 단어 설명 */}
      <div className="flex-1 flex flex-col items-center justify-center py-6">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">단어 뜻</span>
        <p className="text-xl text-gray-800 font-medium text-center leading-relaxed">
          {wordData.meaning}
        </p>
      </div>

      {/* 예문 */}
      <div className="flex-1 flex flex-col items-center justify-center bg-blue-50/50 rounded-2xl p-4">
        <span className="text-xs font-bold text-blue-400 uppercase mb-2">예문</span>
        <p className="text-sm text-gray-600 text-center leading-snug">
          "{wordData.example || "준비된 예문이 없습니다."}"
        </p>
      </div>
    </div>
  );
}
