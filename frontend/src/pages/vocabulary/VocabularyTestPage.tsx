import { useCallback } from 'react';
import { toast } from 'sonner';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FinishedVocabularyTestState,
  getVocabularyDeckRouteState,
  type VocabTestSubmitResult,
  VocabularyTestSession,
  useVocabularyTest,
} from '@/features/vocabulary';
import { BackButton } from '@/shared/ui/back-button';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';

export function VocabularyTestPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { deckId, vocabTitle } = getVocabularyDeckRouteState(location.state);

  const handleInvalidDeck = useCallback(() => {
    toast.error('단어장 정보가 없습니다.');
    navigate('/app/vocabulary');
  }, [navigate]);

  const handleSubmitted = useCallback((serverResult: VocabTestSubmitResult) => {
    navigate('/app/vocabulary/test-result', {
      state: {
        serverResult,
        vocabTitle,
        deckId,
      },
    });
  }, [deckId, navigate, vocabTitle]);

  const {
    questions,
    currentQuestion,
    currentIndex,
    selectedChoiceNum,
    progress,
    isFinished,
    handleNext,
    handlePrev,
    handleSelectOption,
    submitTestResult,
    isLoading,
    error,
  } = useVocabularyTest({
    deckId,
    onInvalidDeck: handleInvalidDeck,
    onSubmitted: handleSubmitted,
  });

  if (isLoading) return <PageLoadingState message="로딩 중..." />;
  if (error) return <PageErrorState message={error} />;
  if (questions.length === 0) return <div className="h-full flex items-center justify-center">문제가 없습니다.</div>;

  if (isFinished) {
    return <FinishedVocabularyTestState onSubmit={submitTestResult} />;
  }

  return (
    <div className="h-full flex flex-col relative">
      <div className="flex items-center gap-3 mb-4">
        <BackButton onClick={() => navigate('/app/vocabulary')} />
        <h1 className="text-2xl font-black text-gray-900 font-nexon">단어 테스트</h1>
      </div>
      <p className="text-gray-500 font-medium">{vocabTitle}</p>

      <VocabularyTestSession
        currentQuestion={currentQuestion}
        currentIndex={currentIndex}
        selectedChoiceNum={selectedChoiceNum}
        progress={progress}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectOption={handleSelectOption}
      />
    </div>
  );
}
