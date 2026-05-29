import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { learningStatisticsApi, type LearningStatisticsResponseDto } from '@/features/learningRecord';
import { simulationApi, type SimulationScoreResponseDto } from '@/features/simulation';

interface UseEmployeeDetailModalOptions {
  employeeId: string;
  isOpen: boolean;
}

export function useEmployeeDetailModal({ employeeId, isOpen }: UseEmployeeDetailModalOptions) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [statistics, setStatistics] = useState<LearningStatisticsResponseDto | null>(null);
  const [simulationScores, setSimulationScores] = useState<SimulationScoreResponseDto | null>(null);

  useEffect(() => {
    if (!isOpen || !employeeId) return;

    let isActive = true;

    Promise.all([
      learningStatisticsApi.getLearningStatistics(employeeId),
      simulationApi.getSimulationScores(employeeId),
    ])
      .then(([stats, scores]) => {
        if (!isActive) return;

        setStatistics(stats);
        setSimulationScores(scores);
      })
      .catch(() => {
        if (!isActive) return;

        setStatistics(null);
        setSimulationScores(null);
        toast.error('직원 학습 분석 정보를 불러오지 못했습니다.');
      });

    return () => {
      isActive = false;
    };
  }, [employeeId, isOpen]);

  return {
    selectedDate,
    setSelectedDate,
    isDatePickerOpen,
    setIsDatePickerOpen,
    statistics,
    simulationScores,
  };
}
