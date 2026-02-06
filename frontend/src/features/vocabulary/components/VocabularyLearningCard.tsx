import type {WordItem} from "@pages/vocabulary/VocabularyLearningPage.tsx";


interface  VocabularyLearningCardProps {
  wordData: WordItem | undefined;
  isFinished: boolean;
  onGoToTest: () => void;
}

export function VocabularyLearningCard({ wordData, isFinished, onGoToTest }: VocabularyLearningCardProps) {

  if (isFinished) {
    return (
      <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col p-8 animate-in fade-in duration-300">

        <div className="flex-1 flex items-center justify-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-check-pop">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#16a34a"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-start text-center gap-2">
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            학습을 완료했습니다
          </h2>
          <p className="text-gray-500 leading-relaxed">
            오늘 학습한 단어를 테스트로<br />
            확인해볼까요?
          </p>
        </div>

        <button
          onClick={onGoToTest}
          className="mt-auto w-full py-4 bg-p-blue-primary text-white rounded-2xl text-lg font-bold
                   hover:bg-p-blue-primary transition-all
                   active:scale-95"
        >
          테스트하기
        </button>
      </div>
    );
  }

  if (!wordData) return null;

  return (
    <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* 카드 구성 */}
      <div className="flex-[2] flex flex-col gap-4">
        {/* 단어 */}
        <div>
          <h2 className="text-4xl font-black text-p-blue-primary tracking-tight">
            {wordData.word}
          </h2>
        </div>

        {/* 단어 설명 */}
        <div>
          <p className="text-xl text-gray-800 text-left font-medium leading-relaxed max-w-[280px]">
            {wordData.meaning}
          </p>
        </div>
      </div>


      {/* 예문 */}
      <div className="flex-1 pt-6 mt-4 border-t border-gray-200 flex items-start justify-center">
        <p className="text-sm text-gray-600 text-left leading-snug">
          "{wordData.example || "준비된 예문이 없습니다."}"
        </p>
      </div>
    </div>
  );
}
