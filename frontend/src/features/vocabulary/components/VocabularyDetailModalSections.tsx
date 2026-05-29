import { Pencil, X } from 'lucide-react';
import type { Vocabulary } from '../types/vocabulary.types';

interface VocabularyDetailHeaderProps {
  vocab: Vocabulary;
  wordCount: number;
  canEdit: boolean;
  onEdit: () => void;
  onClose: () => void;
}

interface VocabularyDetailActionsProps {
  onLearning: () => void;
  onTest: () => void;
}

export function VocabularyDetailHeader({
  vocab,
  wordCount,
  canEdit,
  onEdit,
  onClose,
}: VocabularyDetailHeaderProps) {
  return (
    <div className="p-6 pb-4 border-b border-gray-100 flex-none z-10">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-gray-900 line-clamp-1">{vocab.title}</h2>
          {canEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="p-1.5 text-gray-400 hover:text-p-blue-primary hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
              title="단어장 수정"
            >
              <Pencil className="h-[18px] w-[18px]" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          aria-label="닫기"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex items-center gap-3 text-sm">
        <span className="text-gray-500">
          Created by <span className="font-medium text-gray-700">{vocab.creator}</span>
        </span>
        <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 text-xs font-semibold">
          {wordCount} 단어
        </span>
        {vocab.isCompany && vocab.completionCriteria !== undefined && (
          <span className="bg-blue-50 text-p-blue-primary px-2.5 py-0.5 text-xs font-semibold rounded-md border border-blue-100">
            수료 기준 {vocab.completionCriteria}
          </span>
        )}
      </div>
    </div>
  );
}

export function VocabularyDetailActions({
  onLearning,
  onTest,
}: VocabularyDetailActionsProps) {
  return (
    <div className="p-6 bg-gray-50 flex gap-3">
      <button
        type="button"
        onClick={onLearning}
        className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-colors cursor-pointer"
      >
        학습하기
      </button>
      <button
        type="button"
        onClick={onTest}
        className="flex-1 py-3 bg-p-blue-primary text-white rounded-xl font-bold hover:bg-p-blue-primary transition-colors cursor-pointer"
      >
        테스트하기
      </button>
    </div>
  );
}
