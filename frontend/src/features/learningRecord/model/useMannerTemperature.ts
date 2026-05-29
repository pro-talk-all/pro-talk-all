import { useEffect, useState } from 'react';
import { learningStatisticsApi } from '../api/learningStatisticsApi';
import { getAverageLearningAbilityScore } from './statistics';

const DEFAULT_MANNER_TEMPERATURE = 36.5;

interface UseMannerTemperatureOptions {
  userId?: string;
  isEnabled: boolean;
  fallbackTemperature?: number;
}

export function useMannerTemperature({
  userId,
  isEnabled,
  fallbackTemperature,
}: UseMannerTemperatureOptions) {
  const fallback = fallbackTemperature ?? DEFAULT_MANNER_TEMPERATURE;
  const [remoteTemperature, setRemoteTemperature] = useState<{
    userId: string;
    value: number;
  } | null>(null);

  useEffect(() => {
    if (!isEnabled || !userId) {
      return;
    }

    let isActive = true;

    learningStatisticsApi.getLearningStatistics(userId)
      .then((stats) => {
        if (!isActive) return;

        setRemoteTemperature({
          userId,
          value: getAverageLearningAbilityScore(stats),
        });
      })
      .catch(() => {
        if (!isActive) return;

        setRemoteTemperature({
          userId,
          value: fallback,
        });
      });

    return () => {
      isActive = false;
    };
  }, [fallback, isEnabled, userId]);

  if (!isEnabled || !userId || remoteTemperature?.userId !== userId) {
    return fallback;
  }

  return remoteTemperature.value;
}
