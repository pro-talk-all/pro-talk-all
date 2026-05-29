import { useCallback, useEffect, useMemo, useState } from 'react';
import { simulationApi } from '../api/simulationApi';
import { filterSimulationHistoryByDate } from './history';
import type { SimulationResultResponseDto } from '../types/simulation.types';

export function useSimulationHistory(userId?: string) {
  const [selectedSimulAttemptId, setSelectedSimulAttemptId] = useState<string | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [allSimulationRecords, setAllSimulationRecords] = useState<SimulationResultResponseDto[]>([]);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!userId) {
        setHistoryError('사용자 정보를 찾을 수 없습니다.');
        setAllSimulationRecords([]);
        return;
      }

      try {
        const response = await simulationApi.getSimulationHistory(userId);
        setAllSimulationRecords(response || []);
        setHistoryError(null);
      } catch {
        setHistoryError('시뮬레이션 기록을 불러오지 못했습니다.');
        setAllSimulationRecords([]);
      }
    };

    fetchHistory();
  }, [userId]);

  const filteredRecords = useMemo(
    () => filterSimulationHistoryByDate(allSimulationRecords, selectedDate),
    [allSimulationRecords, selectedDate]
  );

  const openDetailModal = useCallback((simulAttemptId: string) => {
    setSelectedSimulAttemptId(simulAttemptId);
    setIsDetailModalOpen(true);
  }, []);

  const closeDetailModal = useCallback(() => {
    setIsDetailModalOpen(false);
  }, []);

  const clearSelectedDate = useCallback(() => {
    setSelectedDate(undefined);
  }, []);

  return {
    selectedDate,
    setSelectedDate,
    clearSelectedDate,
    filteredRecords,
    historyError,
    selectedSimulAttemptId,
    isDetailModalOpen,
    openDetailModal,
    closeDetailModal,
  };
}
