import { Play } from 'lucide-react';
import type { SimulationHistoryRecord } from '../model/history';
import { formatKoreanDate, isValidDate, toDate } from '@/shared/lib/date';
import { CircularScore } from '@/shared/ui/circular-score';

interface SimulationHistoryCardProps {
  record: SimulationHistoryRecord;
  onClick: () => void;
}

export function SimulationHistoryCard({ record, onClick }: SimulationHistoryCardProps) {
  const date = toDate(record.createdAt);
  const formattedDate = isValidDate(date) ? formatKoreanDate(date) : '날짜 정보 없음';

  return (
    <div
      onClick={onClick}
      className="bg-gray-100 rounded-xl p-5 shadow-custom border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group transition-all cursor-pointer hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-500">{formattedDate}</span>
        <div className="flex items-center gap-3 mt-1">
          <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded font-medium">
            시뮬레이션
          </span>
          <h4 className="font-bold text-lg text-gray-900">{record.title}</h4>
        </div>
      </div>
      <div className="flex items-center gap-6 self-end sm:self-center">
        <CircularScore score={Math.round(record.score)} size={48} />
        <button className="text-gray-300 group-hover:text-primary transition-colors">
          <Play className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
