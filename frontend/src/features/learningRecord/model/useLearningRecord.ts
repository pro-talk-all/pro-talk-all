import { useEffect, useState } from 'react';
import { useAuthStore } from '@/features/auth';
import { learningStatisticsApi } from '../api/learningStatisticsApi';
import type { LearningStatisticsResponseDto } from '../types/learningStatistics.types';
import { simulationApi, type SimulationScoreResponseDto } from '@/features/simulation';
import { useLearningRecordOjt } from './useLearningRecordOjt';

export function useLearningRecord(refreshKey?: string) {
  const { userInfo } = useAuthStore();
  const isCompanyMember = Boolean(userInfo?.company?.companyId);

  const [analysisDate, setAnalysisDate] = useState<Date | undefined>(new Date());
  const [statistics, setStatistics] = useState<LearningStatisticsResponseDto | null>(null);
  const [simulationScores, setSimulationScores] = useState<SimulationScoreResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const ojtRecord = useLearningRecordOjt({
    userInfo,
    isCompanyMember,
    refreshKey,
  });

  useEffect(() => {
    const fetchStatistics = async () => {
      if (!userInfo?.userId) {
        setError('사용자 정보를 찾을 수 없습니다.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const [statsData, scoresData] = await Promise.all([
          learningStatisticsApi.getLearningStatistics(userInfo.userId),
          simulationApi.getSimulationScores(userInfo.userId),
        ]);
        setStatistics(statsData);
        setSimulationScores(scoresData);
      } catch {
        setError('학습 기록을 불러오는 데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, [userInfo?.userId, refreshKey]);

  const handleDateClick = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date > today) return;
    setAnalysisDate(date);
  };

  return {
    analysisDate,
    setAnalysisDate,
    statistics,
    simulationScores,
    isLoading,
    error,
    isCompanyMember,
    streakDays: statistics?.streakDays || 0,
    temperature: userInfo?.mannerTemp ?? 36.5,
    studiedLogs: statistics?.studiedLogs || [],
    ojtProgress: ojtRecord.ojtProgress,
    ojtPolicy: ojtRecord.ojtPolicy,
    isOjtLoading: ojtRecord.isOjtLoading,
    ojtProgressBarPercent: ojtRecord.ojtProgressBarPercent,
    roundedOjtProgressPercent: ojtRecord.roundedOjtProgressPercent,
    canShowOjtCertificate: ojtRecord.canShowOjtCertificate,
    handleDateClick,
    handleOpenCertificate: ojtRecord.handleOpenCertificate,
    isCertModalOpen: ojtRecord.isCertModalOpen,
    setIsCertModalOpen: ojtRecord.setIsCertModalOpen,
    certificateData: ojtRecord.certificateData,
  };
}
