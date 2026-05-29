import { createPortal } from 'react-dom';
import { Calendar, ChevronDown, X } from 'lucide-react';
import { useEmployeeDetailModal } from '../hooks/useEmployeeDetailModal';
import type { EmployeeDetailData } from '../model/employeeDetail';
import { formatDotDate } from '@/shared/lib/date';
import { DatePickerPopup } from '@/shared/ui/date-picker-popup';
import { LearningStatisticsDashboard, StatCardSmall } from '@/widgets/learning-dashboard/LearningStatisticsDashboard';

interface EmployeeDetailModalProps {
  employee: EmployeeDetailData;
  isOpen: boolean;
  onClose: () => void;
}

export function EmployeeDetailModal({ employee, isOpen, onClose }: EmployeeDetailModalProps) {
  const {
    selectedDate,
    setSelectedDate,
    isDatePickerOpen,
    setIsDatePickerOpen,
    statistics,
    simulationScores,
  } = useEmployeeDetailModal({ employeeId: employee.employeeId, isOpen });

  if (!isOpen) return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[200]"
        onClick={onClose}
      />

      <div
        className="fixed inset-0 z-[210] flex items-center justify-center p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="w-full max-w-6xl bg-[#F3F4F6] rounded-xl shadow-2xl overflow-hidden flex flex-col h-[88vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-8 py-5 bg-[#EEEEEE] border-b border-gray-200/50">
            <h2 className="text-xl font-bold text-text-light tracking-tight">
              {employee.name} 분석 기록
            </h2>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <button
                  onClick={() => setIsDatePickerOpen((value) => !value)}
                  className="flex items-center space-x-2 bg-white border border-gray-200 rounded-md px-3 py-1.5 shadow-sm hover:bg-gray-50 transition"
                >
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">
                    {selectedDate ? formatDotDate(selectedDate) : '날짜 선택'}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {isDatePickerOpen && (
                  <DatePickerPopup
                    selected={selectedDate ?? undefined}
                    onSelect={(date) => {
                      if (date) setSelectedDate(date);
                      setIsDatePickerOpen(false);
                    }}
                    onClose={() => setIsDatePickerOpen(false)}
                  />
                )}
              </div>

              <button
                onClick={() => setSelectedDate(null)}
                className={`bg-white border border-gray-200 rounded-md px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition ${!selectedDate ? 'bg-gray-100 font-bold ring-2 ring-gray-200' : ''}`}
              >
                전체
              </button>

              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition ml-2 p-1"
              >
                <X className="w-7 h-7" />
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 overflow-y-auto flex-grow bg-[#F3F4F6]">
            <LearningStatisticsDashboard
              statistics={statistics}
              simulationScores={simulationScores}
              selectedDate={selectedDate}
              defaultValues={{
                learnedWords: employee.learnedWords,
                completedSimulations: employee.completedSimulations,
                scores: {
                  comprehension: employee.comprehension,
                  accuracy: employee.accuracy,
                  mannerScore: employee.mannerScore,
                  expression: employee.expression,
                  clarity: employee.clarity,
                },
              }}
              extraStatCards={
                <>
                  {employee.reqDecCount > 0 && (
                    <StatCardSmall title="필수 단어 수" value={`${employee.reqDecCount}개`} />
                  )}
                  {employee.reqSimulCount > 0 && (
                    <StatCardSmall title="필수 시뮬레이션" value={`${employee.reqSimulCount}개`} />
                  )}
                </>
              }
              leftSectionClassName="w-full lg:w-5/12"
              rightSectionClassName="w-full lg:w-7/12"
            />
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
