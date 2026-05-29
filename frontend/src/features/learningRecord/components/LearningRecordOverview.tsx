import { useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { YearlyCalendar } from '@/shared/ui/yearly-calendar';
import type { DailyStudyLog } from '@/shared/ui/yearly-calendar';
import { TooltipInfo } from '@/shared/ui/tooltip-info';
import { WaveTemperature } from '@/shared/ui/wave-temperature';

interface LearningRecordOverviewProps {
  streakDays: number;
  temperature: number;
  studiedLogs: DailyStudyLog[];
  analysisDate?: Date;
  onDateClick: (date: Date) => void;
}

export function LearningRecordOverview({
  streakDays,
  temperature,
  studiedLogs,
  analysisDate,
  onDateClick,
}: LearningRecordOverviewProps) {
  const [isMannerTooltipOpen, setIsMannerTooltipOpen] = useState(false);
  const mannerTooltipRef = useRef<HTMLDivElement>(null);

  return (
    <section className="w-full lg:h-[38%] lg:min-h-[280px] flex flex-col lg:flex-row gap-4 mb-12">
      <div className="bf- w-full lg:w-[30%] lg:min-w-[260px] flex flex-col sm:flex-row lg:flex-col gap-4">
        <div className="bg-p-white rounded-2xl shadow-custom border border-gray-200 flex-1 p-5 flex flex-col justify-center min-h-[120px]">
          <div className="flex items-start justify-between mb-2">
            <span className="text-2xl">🔥</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">연속 학습 {streakDays} 일째</h3>
          <p className="font-medium text-sm text-p-gray-6">학습 습관을 유지하고 있어요</p>
        </div>

        <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 flex-1 relative flex flex-col z-10 min-h-[120px]">
          <div className="p-5 z-20">
            <div className="flex items-center gap-1 mb-4 relative z-30" ref={mannerTooltipRef}>
              <span className="text-sm text-p-gray-6 font-medium">현재 매너 온도</span>
              <button
                type="button"
                onClick={() => setIsMannerTooltipOpen((current) => !current)}
                className="p-0.5 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Info className="w-4 h-4 text-gray-400 cursor-help" />
              </button>
              <TooltipInfo
                title="매너온도 정보"
                description="이해력, 정확성, 공적 매너, 표현력, 명확성 점수를 기반으로 산출됩니다."
                isOpen={isMannerTooltipOpen}
                onClose={() => setIsMannerTooltipOpen(false)}
                className="bottom-full left-[85px] mb-2"
              />
            </div>
            <div className="text-4xl font-bold text-primary">{temperature}°C</div>
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-[10px]">
            <WaveTemperature temperature={temperature} className="absolute inset-0" />
          </div>
        </div>
      </div>

      <div className="bg-p-white rounded-[10px] shadow-custom border border-gray-200 flex-1 p-4 flex items-center overflow-hidden min-h-[200px]">
        <YearlyCalendar
          year={new Date().getFullYear()}
          studiedLogs={studiedLogs}
          className="w-full"
          onDateClick={onDateClick}
          selectedDate={analysisDate ?? null}
        />
      </div>
    </section>
  );
}
