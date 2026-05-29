import { useCallback } from 'react';
import { toast } from 'sonner';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  getVocabularyDeckRouteState,
  useVocabularyLearning,
  VocabularyLearningCard,
} from '@/features/vocabulary';
import { BackButton } from '@/shared/ui/back-button';
import { PrevButton } from '@/shared/ui/prev-button';
import { NextButton } from '@/shared/ui/next-button';
import { ProgressBar } from '@/shared/ui/progress-bar';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';

export function VocabularyLearningPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { vocabId, deckId, vocabTitle } = getVocabularyDeckRouteState(location.state);

  const handleInvalidDeck = useCallback(() => {
    toast.error('잘못된 접근입니다.');
    navigate('/app/vocabulary');
  }, [navigate]);

  const {
    words,
    currentWord,
    currentIndex,
    isFinished,
    handlePrev,
    handleNext,
    isLoading,
    error,
  } = useVocabularyLearning({ vocabId, onInvalidDeck: handleInvalidDeck });

  const handleGoToTest = () => {
    navigate('/app/vocabulary/test', {
      state: { deckId, vocabTitle },
    });
  };

  if (isLoading) {
    return <PageLoadingState message="학습 단어를 불러오는 중..." />;
  }

  if (error) {
    return <PageErrorState message={error} />;
  }

  if (words.length === 0) {
    return <div className="h-full flex items-center justify-center">학습할 단어가 없습니다.</div>;
  }

  return (
    <div className="h-full flex flex-col relative">
      <div className="flex items-center gap-3">
        <BackButton onClick={() => navigate('/app/vocabulary')} />
        <h1 className="text-2xl font-black text-gray-900 font-nexon">단어 학습</h1>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-7xl mx-auto flex items-center gap-8">
          <PrevButton
            onClick={handlePrev}
            disabled={currentIndex === 0}
          />

          <div className="flex-1 flex justify-center">
            <VocabularyLearningCard
              wordData={currentWord}
              isFinished={isFinished}
              onGoToTest={handleGoToTest}
            />
          </div>

          <NextButton
            onClick={handleNext}
            disabled={currentIndex === words.length}
          />
        </div>
      </div>

      <div className="max-w-sm mx-auto w-full mt-12 space-y-3">
        <ProgressBar current={currentIndex + 1} total={words.length} isFinished={isFinished} />
      </div>
    </div>
  );
}
