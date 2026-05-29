import { useLocation, useNavigate } from 'react-router-dom';
import {
  calculateVocabTestScore,
  getVocabTestFeedback,
  getVocabularyTestResultRouteState,
  type WrongVocabDto,
} from '@/features/vocabulary';

interface ScoreSummaryProps {
  score: number;
  correctCount: number;
  totalCount: number;
  feedback: string;
}

function ScoreSummary({ score, correctCount, totalCount, feedback }: ScoreSummaryProps) {
  return (
    <div className="flex gap-6 mb-6 w-full">
      <div className="w-2/5 flex-shrink bg-white p-6 rounded-2xl border border-gray-100">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-tight mb-4">총점</h3>
        <div className="flex items-end gap-6">
          <span className="text-5xl font-black text-p-blue-primary">{score}점</span>
          <span className="text-gray-500 font-medium">
            <span className="font-bold text-gray-900">{correctCount}</span>
            / {totalCount}
          </span>
        </div>
      </div>

      <div className="w-3/5 flex-shrink bg-white p-6 rounded-2xl border border-gray-100">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-tight mb-4">총평</h3>
        <p className="text-lg text-gray-700 font-medium leading-relaxed">{feedback}</p>
      </div>
    </div>
  );
}

function WrongVocabularyList({ wrongVocabs }: { wrongVocabs: WrongVocabDto[] }) {
  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
        <h3 className="font-bold text-gray-800">틀린 단어</h3>
      </div>

      <div className="p-4 space-y-3 max-h-[320px] overflow-y-auto px-4 py-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
        {wrongVocabs.length > 0 ? (
          wrongVocabs.map((item) => (
            <div
              key={`${item.word}-${item.meaning}`}
              className="flex justify-between items-center px-5 py-4 bg-gray-50 rounded-2xl border border-gray-100"
            >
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
  );
}

export function VocabularyTestResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const resultState = getVocabularyTestResultRouteState(location.state);

  if (!resultState) return <div>결과 데이터가 없습니다.</div>;

  const { serverResult, vocabTitle, deckId } = resultState;
  const { correctCount, totalCount, wrongVocabs } = serverResult;
  const score = calculateVocabTestScore(serverResult);
  const feedback = getVocabTestFeedback(score);

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full">
        <div className="mb-8 flex items-start gap-3">
          <h1 className="text-2xl font-black text-gray-900 font-nexon">테스트 결과</h1>
        </div>

        <ScoreSummary
          score={score}
          correctCount={correctCount}
          totalCount={totalCount}
          feedback={feedback}
        />
      </div>

      <WrongVocabularyList wrongVocabs={wrongVocabs} />

      <div className="mt-auto left-0 right-0 flex justify-center pt-6 pb-[20px] w-full">
        <div className="flex gap-4 w-full max-w-[640px] px-6 justify-center">
          <button
            type="button"
            onClick={() => navigate('/app/vocabulary')}
            className="min-w-[140px] py-4 bg-p-gray-4 text-gray-700 rounded-2xl font-bold hover:bg-p-gray-5 transition-all"
          >
            목록으로
          </button>
          <button
            type="button"
            onClick={() => navigate('/app/vocabulary/test', { state: { deckId, vocabTitle } })}
            className="min-w-[140px] py-4 bg-p-blue-primary text-white rounded-2xl font-bold hover:bg-p-blue-dark transition-all"
          >
            다시 테스트
          </button>
        </div>
      </div>

    </div>
  );
}
