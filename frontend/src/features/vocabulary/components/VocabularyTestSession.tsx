import type { ChoiceDto, TestItemDto } from '../types/vocabularyTest.types';
import { NextButton } from '@/shared/ui/next-button';
import { PrevButton } from '@/shared/ui/prev-button';
import { ProgressBar } from '@/shared/ui/progress-bar';
import { cn } from '@/shared/lib/class-name';

interface TestChoiceButtonProps {
  choice: ChoiceDto;
  isSelected: boolean;
  onSelect: (choiceNum: number) => void;
}

interface VocabularyTestSessionProps {
  currentQuestion: TestItemDto;
  currentIndex: number;
  selectedChoiceNum: number | undefined;
  progress: {
    current: number;
    total: number;
  };
  onPrev: () => void;
  onNext: () => void;
  onSelectOption: (choiceNum: number) => void;
}

function TestChoiceButton({ choice, isSelected, onSelect }: TestChoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(choice.testChoiceNum)}
      className={cn(
        'group relative flex items-center p-5 rounded-2xl border-2 transition-all duration-200 text-left shadow-sm',
        isSelected ? 'border-p-blue-primary bg-blue-50' : 'border-white bg-white hover:border-blue-200'
      )}
    >
      <span
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm mr-4 transition-colors',
          isSelected
            ? 'bg-p-blue-primary text-white'
            : 'bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-p-blue-primary'
        )}
      >
        {choice.testChoiceNum}
      </span>

      <span
        className={cn(
          'text-lg font-bold leading-snug transition-colors',
          isSelected ? 'text-p-blue-primary' : 'text-gray-700'
        )}
      >
        {choice.testChoiceContent}
      </span>
    </button>
  );
}

export function FinishedVocabularyTestState({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="h-full flex items-center justify-center p-8">
      <div className="bg-white p-10 rounded-3xl text-center max-w-sm w-full shadow-sm border border-gray-100">
        <h2 className="text-2xl font-black mb-4">테스트 종료</h2>
        <p className="text-gray-500 mb-8">
          모든 문제를 풀었습니다.<br />
          결과를 확인해보세요!
        </p>
        <button
          type="button"
          onClick={onSubmit}
          className="w-full py-4 bg-p-blue-primary text-white rounded-2xl font-bold hover:bg-p-blue-primary transition-all"
        >
          결과 확인하기
        </button>
      </div>
    </div>
  );
}

export function VocabularyTestSession({
  currentQuestion,
  currentIndex,
  selectedChoiceNum,
  progress,
  onPrev,
  onNext,
  onSelectOption,
}: VocabularyTestSessionProps) {
  return (
    <>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-7xl flex items-center gap-8">
          <PrevButton
            onClick={onPrev}
            disabled={currentIndex === 0}
          />

          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white px-10 py-12 rounded-2xl shadow-sm border border-gray-100 text-center relative overflow-hidden">
              <span className="inline-block px-4 py-1.5 bg-blue-50 text-p-blue-primary font-black text-xs uppercase tracking-widest rounded-full mb-6">
                Question {currentIndex + 1}
              </span>
              <h2 className="text-xl text-gray-400 font-medium mb-4 leading-relaxed">
                {currentQuestion.testQuestion}
              </h2>
              <p className="text-4xl sm:text-2xl font-black text-gray-900 leading-tight">
                {currentQuestion.testQuestionContent}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.choices.map((choice) => {
                const isSelected = selectedChoiceNum === choice.testChoiceNum;
                return (
                  <TestChoiceButton
                    key={choice.testChoiceNum}
                    choice={choice}
                    isSelected={isSelected}
                    onSelect={onSelectOption}
                  />
                );
              })}
            </div>
          </div>

          <NextButton onClick={onNext} />
        </div>
      </div>

      <div className="mt-auto pt-12">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full relative h-16">
          <ProgressBar current={progress.current} total={progress.total} isFinished={false} />
        </div>
      </div>
    </>
  );
}
