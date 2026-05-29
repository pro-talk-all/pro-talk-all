import type { MouseEvent } from 'react';
import { X } from 'lucide-react';
import type { Vocabulary } from '../types/vocabulary.types';
import { useVocabularyWords } from '../model/useVocabularyWords';
import { VocabularyWordList } from './VocabularyWordList';
import { cn } from '@/shared/lib/class-name';

interface VocabularyListDetailModalProps {
  vocab: Vocabulary;
  onClose: () => void;
  isSubscribed: boolean;
  onSubscribe: () => void;
  onUnsubscribe: () => void;
  onEdit?: () => void;
}

export function VocabularyListDetailModal({
  vocab,
  onClose,
  isSubscribed,
  onSubscribe,
  onUnsubscribe,
  onEdit,
}: VocabularyListDetailModalProps) {
  const { words, isLoading, error } = useVocabularyWords({
    deckId: vocab.id,
    subscriptionId: isSubscribed ? vocab.subId : undefined,
    preferSubscriptionWords: isSubscribed,
  });

  const handleBackdropClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleActionButtonClick = () => {
    if (onEdit) {
      onEdit();
      return;
    }
    if (isSubscribed) {
      onUnsubscribe();
    } else {
      onSubscribe();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">
        <div className="p-6 pb-4 border-b border-gray-100 flex-none z-10">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900 line-clamp-1">
                {vocab.title}
              </h2>

            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-gray-400"
              aria-label="닫기"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-500">
              Created by <span className="font-medium text-gray-700">{vocab.creator}</span>
            </span>
            <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 text-xs font-semibold rounded-md">
              {vocab.wordCount || words.length} 단어
            </span>
            {vocab.isCompany && vocab.completionCriteria !== undefined && (
              <span className="bg-blue-50 text-p-blue-primary px-2.5 py-0.5 text-xs font-semibold rounded-md border border-blue-100">
                수료 기준 {vocab.completionCriteria}
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-white min-h-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <VocabularyWordList words={words} isLoading={isLoading} error={error} />
        </div>

        <div className="p-6 bg-gray-50">
          <button
            type="button"
            onClick={handleActionButtonClick}
            className={cn(
              'w-full py-4 rounded-xl font-bold transition-all shadow-md',
              onEdit
                ? 'bg-p-blue-primary text-white hover:bg-p-blue-primary'
                : isSubscribed
                  ? 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  : 'bg-p-blue-primary text-white hover:bg-p-blue-primary'
            )}
          >
            {onEdit ? '수정하기' : (isSubscribed ? '구독취소' : '구독하기')}
          </button>
        </div>
      </div>
    </div>
  );
}
