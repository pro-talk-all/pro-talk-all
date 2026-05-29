import { useRef, useState, type RefObject } from 'react';
import { Calendar as CalendarIcon, ChevronDown } from 'lucide-react';
import { DatePickerPopup } from '@/shared/ui/date-picker-popup';
import { useClickOutside } from '@/shared/hooks/use-click-outside';
import { cn } from '@/shared/lib/class-name';
import { formatDotDateValue } from '@/shared/lib/date';
import { SimulationHistoryCard } from './SimulationHistoryCard';
import { SimulationHistoryDetailModal } from './SimulationHistoryDetailModal';
import { useSimulationHistory } from '../model/useSimulationHistory';
import type { SimulationHistoryRecord } from '../model/history';

interface SimulationHistorySectionProps {
  userId?: string;
  onGoToSimulation: () => void;
}

interface HistoryDateFilterProps {
  selectedDate: Date | undefined;
  isOpen: boolean;
  datePickerRef: RefObject<HTMLDivElement | null>;
  onToggle: () => void;
  onSelect: (date: Date | undefined) => void;
  onClear: () => void;
  onClose: () => void;
}

interface SimulationHistoryListProps {
  records: SimulationHistoryRecord[];
  historyError: string | null;
  selectedDate: Date | undefined;
  onOpenDetail: (simulAttemptId: string) => void;
  onGoToSimulation: () => void;
}

function HistoryDateFilter({
  selectedDate,
  isOpen,
  datePickerRef,
  onToggle,
  onSelect,
  onClear,
  onClose,
}: HistoryDateFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <div ref={datePickerRef} className="relative">
        <button
          type="button"
          onClick={onToggle}
          className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm flex items-center gap-2 hover:border-gray-300 transition-colors"
        >
          <CalendarIcon className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700 font-medium">
            {formatDotDateValue(selectedDate, { fallback: '날짜 선택' })}
          </span>
          <ChevronDown
            className={cn('w-4 h-4 text-gray-400 transition-transform', isOpen && 'rotate-180')}
          />
        </button>
        {isOpen && (
          <DatePickerPopup
            selected={selectedDate}
            onSelect={(date) => {
              onSelect(date);
              onClose();
            }}
            onClose={onClose}
          />
        )}
      </div>
      <button
        type="button"
        onClick={onClear}
        className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
      >
        전체
      </button>
    </div>
  );
}

function SimulationHistoryList({
  records,
  historyError,
  selectedDate,
  onOpenDetail,
  onGoToSimulation,
}: SimulationHistoryListProps) {
  if (historyError) {
    return (
      <div className="flex flex-col items-center justify-center py-8 gap-4">
        <p className="text-center text-gray-500">{historyError}</p>
      </div>
    );
  }

  if (records.length > 0) {
    return (
      <>
        {records.map((record) => (
          <SimulationHistoryCard
            key={record.simulAttemptId}
            record={record}
            onClick={() => onOpenDetail(record.simulAttemptId)}
          />
        ))}
      </>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-8 gap-4">
      <p className="text-center text-gray-500">
        {selectedDate ? '해당 날짜의 기록이 없습니다.' : '시뮬레이션 기록이 없습니다.'}
      </p>
      <button
        type="button"
        onClick={onGoToSimulation}
        className="px-6 py-3 bg-p-blue-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
      >
        시뮬레이션 하러가기
      </button>
    </div>
  );
}

export function SimulationHistorySection({
  userId,
  onGoToSimulation,
}: SimulationHistorySectionProps) {
  const {
    selectedDate,
    setSelectedDate,
    clearSelectedDate,
    filteredRecords,
    historyError,
    selectedSimulAttemptId,
    isDetailModalOpen,
    openDetailModal,
    closeDetailModal,
  } = useSimulationHistory(userId);

  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  useClickOutside(datePickerRef, () => setIsDatePickerOpen(false), isDatePickerOpen);

  return (
    <section className="flex-1 min-h-0 flex flex-col mt-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
        <h1 className="font-nexon text-2xl font-bold text-p-black">내 시뮬레이션 기록</h1>
        <HistoryDateFilter
          selectedDate={selectedDate}
          isOpen={isDatePickerOpen}
          datePickerRef={datePickerRef}
          onToggle={() => setIsDatePickerOpen((isOpen) => !isOpen)}
          onSelect={setSelectedDate}
          onClear={clearSelectedDate}
          onClose={() => setIsDatePickerOpen(false)}
        />
      </div>
      <div className="bg-p-white px-4 py-3 rounded-2xl shadow-sm border border-gray-200 flex-1 min-h-0 overflow-hidden">
        <div className="h-full overflow-y-auto space-y-3 px-2 pt-2 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
          <SimulationHistoryList
            records={filteredRecords}
            historyError={historyError}
            selectedDate={selectedDate}
            onOpenDetail={openDetailModal}
            onGoToSimulation={onGoToSimulation}
          />
        </div>
      </div>

      {isDetailModalOpen && selectedSimulAttemptId && (
        <SimulationHistoryDetailModal
          simulAttemptId={selectedSimulAttemptId}
          onClose={closeDetailModal}
        />
      )}
    </section>
  );
}
