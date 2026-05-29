import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { cn } from '@/shared/lib/class-name';
import type { WordSearchResponseDto } from '../types/vocabulary.types';

interface VocabularyWordListProps {
  words: WordSearchResponseDto[];
  isLoading: boolean;
  error: string | null;
  itemClassName?: string;
}

export function VocabularyWordList({
  words,
  isLoading,
  error,
  itemClassName,
}: VocabularyWordListProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-600 py-10">{error}</div>;
  }

  if (words.length === 0) {
    return <div className="text-center text-gray-500 py-10">단어가 없습니다.</div>;
  }

  return (
    <div className="space-y-3">
      {words.map((item) => (
        <div
          key={item.wordId}
          className={cn(
            'flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100',
            itemClassName
          )}
        >
          <span className="font-bold text-gray-800 text-lg">{item.wordTerm}</span>
          <span className="text-gray-600 text-sm font-medium">{item.wordDescription}</span>
        </div>
      ))}
    </div>
  );
}
