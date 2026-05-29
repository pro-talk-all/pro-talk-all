import { useEffect, useState } from 'react';
import { simulationApi } from '../api/simulationApi';
import type { SimulationResultDetailResponseDto } from '../types/simulation.types';

export function useSimulationHistoryDetail(simulAttemptId?: string) {
  const [detail, setDetail] = useState<SimulationResultDetailResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!simulAttemptId) {
        setDetail(null);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const data = await simulationApi.getSimulationDetail(simulAttemptId);
        setDetail(data || null);
        setError(null);
      } catch {
        setDetail(null);
        setError('시뮬레이션 상세 정보를 불러오지 못했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
  }, [simulAttemptId]);

  return {
    detail,
    isLoading,
    error,
  };
}
