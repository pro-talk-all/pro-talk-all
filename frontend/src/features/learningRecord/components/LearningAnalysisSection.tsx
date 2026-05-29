import { useRef, useState } from 'react';
import { Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import { DatePickerPopup } from '@/shared/ui/date-picker-popup';
import { formatDotDateValue } from '@/shared/lib/date';
import { useClickOutside } from '@/shared/hooks/use-click-outside';
import { LearningStatisticsDashboard } from '@/widgets/learning-dashboard/LearningStatisticsDashboard';
import type { LearningSimulationScoreData, LearningStatisticsData } from '../model/statistics';

interface LearningAnalysisSectionProps {
  analysisDate?: Date;
  onAnalysisDateChange: (date?: Date) => void;
  statistics: LearningStatisticsData | null;
  simulationScores: LearningSimulationScoreData | null;
}

export function LearningAnalysisSection({
  analysisDate,
  onAnalysisDateChange,
  statistics,
  simulationScores,
}: LearningAnalysisSectionProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  useClickOutside(datePickerRef, () => setIsDatePickerOpen(false));

  return (
    <section className="flex-1 flex flex-col gap-3 lg:min-h-[480px] mb-12">
      <div className="flex flex-wrap justify-between items-center gap-2 shrink-0 mb-4">
        <h1 className="font-nexon text-2xl font-bold text-p-black">사용자 분석 기록</h1>
        <div className="flex gap-2">
          <div className="relative" ref={datePickerRef}>
            <button
              type="button"
              onClick={() => setIsDatePickerOpen((current) => !current)}
              className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition shadow-sm"
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              {formatDotDateValue(analysisDate, { fallback: '날짜 선택' })}
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {isDatePickerOpen && (
              <DatePickerPopup
                selected={analysisDate}
                onSelect={onAnalysisDateChange}
                onClose={() => setIsDatePickerOpen(false)}
              />
            )}
          </div>
          <button
            type="button"
            onClick={() => onAnalysisDateChange(undefined)}
            className={`bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition font-medium shadow-sm ${!analysisDate ? 'bg-gray-100 font-bold' : ''}`}
          >
            전체
          </button>
        </div>
      </div>

      <LearningStatisticsDashboard
        statistics={statistics}
        simulationScores={simulationScores}
        selectedDate={analysisDate}
        className="flex-1 min-h-0"
        leftSectionClassName="w-full lg:w-[60%]"
        rightSectionClassName="w-full lg:w-[40%]"
      />
    </section>
  );
}
