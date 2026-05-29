import { Check } from 'lucide-react';
import type { VocabularyLearningWord } from '../model/learning';

interface VocabularyLearningCardProps {
  wordData: VocabularyLearningWord | undefined;
  isFinished: boolean;
  onGoToTest: () => void;
}

function FinishedLearningCard({ onGoToTest }: { onGoToTest: () => void }) {
  return (
    <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col p-8 animate-in fade-in duration-300">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-check-pop">
          <Check className="h-10 w-10 text-green-600" strokeWidth={3} />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-start text-center gap-2">
        <h2 className="text-2xl font-black text-gray-900 mb-2">학습을 완료했습니다</h2>
        <p className="text-gray-500 leading-relaxed">
          오늘 학습한 단어를 테스트로<br />
          확인해볼까요?
        </p>
      </div>

      <button
        type="button"
        onClick={onGoToTest}
        className="mt-auto w-full py-4 bg-p-blue-primary text-white rounded-2xl text-lg font-bold hover:bg-p-blue-primary transition-all active:scale-95"
      >
        테스트하기
      </button>
    </div>
  );
}

export function VocabularyLearningCard({ wordData, isFinished, onGoToTest }: VocabularyLearningCardProps) {
  if (isFinished) {
    return <FinishedLearningCard onGoToTest={onGoToTest} />;
  }

  if (!wordData) return null;

  return (
    <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex-[2] flex flex-col gap-4">
        <div>
          <h2 className="text-4xl font-black text-p-blue-primary tracking-tight">
            {wordData.word}
          </h2>
        </div>

        <div>
          <p className="text-xl text-gray-800 text-left font-medium leading-relaxed max-w-[280px]">
            {wordData.meaning}
          </p>
        </div>
      </div>

      <div className="flex-1 pt-6 mt-4 border-t border-gray-200 flex items-start justify-center">
        <p className="text-sm text-gray-600 text-left leading-snug">
          "{wordData.example || '준비된 예문이 없습니다.'}"
        </p>
      </div>
    </div>
  );
}
