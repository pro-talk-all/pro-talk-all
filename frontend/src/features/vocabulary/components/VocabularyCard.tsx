import { Award } from 'lucide-react';
import type { Vocabulary } from '../types/vocabulary.types';
import {
  calculateVocabularyProgressPercent,
  isCompanyVocabularyCompleted,
  isVocabularyProgressPerfect,
} from '../model/progress';
import { cn } from '@/shared/lib/class-name';

interface VocabularyCardProps {
  data: Vocabulary;
  onClick: (id: string) => void;
}

export const VocabularyCard = ({ data, onClick }: VocabularyCardProps) => {
  const { id, title, creator, progress, isCompany, completionCriteria } = data;
  const percentage = calculateVocabularyProgressPercent(progress);
  const isPerfect = isVocabularyProgressPerfect(progress);
  const isCompleted = isCompanyVocabularyCompleted(data);
  const progressTextColor = isCompany || !isPerfect ? 'text-p-blue-primary' : 'text-white';

  return (
    <article
      onClick={() => onClick(id)}
      className={cn(
        'relative flex flex-col justify-between w-[240px] h-[340px] p-6 rounded-xl transition-all duration-300 cursor-pointer group border hover:shadow-lg hover:-translate-y-0.5',
        isCompany ? 'bg-p-blue-primary border-p-blue-primary text-white' : 'bg-white border-gray-100'
      )}
    >
      {isCompleted && (
        <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white text-p-blue-primary shadow-md">
          <Award className="w-4 h-4" />
        </div>
      )}

      <div>
        <p
          className={cn(
            'text-[12px] font-medium mb-2',
            isCompany ? 'text-blue-100' : 'text-gray-500'
          )}
        >
          created by {creator}
        </p>
        <h3
          className={cn(
            'text-[28px] font-bold mb-3 line-clamp-2 break-keep break-words',
            isCompany ? 'text-white' : 'text-gray-900'
          )}
        >
          {title}
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        {isCompany && completionCriteria !== undefined && (
          <div className="w-full h-8 flex items-center justify-start">
            <div className="w-1/2 py-1 text-[10pt] font-light rounded-full text-center text-white border border-white">
              수료 기준 {completionCriteria}
            </div>
          </div>
        )}

        <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden relative">
          <div
            className={cn(
              'h-full absolute top-0 left-0 rounded-l-full transition-all',
              isCompany
                ? isCompleted ? 'bg-white' : 'bg-blue-200'
                : isPerfect ? 'bg-p-blue-primary' : 'bg-blue-200'
            )}
            style={{ width: `${percentage}%` }}
          />

          <div className="absolute inset-0 flex items-center justify-center z-10">
            <span className={cn('text-xs font-bold', progressTextColor)}>
              {progress.current} / {progress.total}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
