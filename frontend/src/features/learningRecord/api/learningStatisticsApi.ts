import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type { LearningStatisticsResponseDto } from '../types/learningStatistics.types';

export const learningStatisticsApi = {
    getLearningStatistics: async (userId: string): Promise<LearningStatisticsResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<LearningStatisticsResponseDto>>(
            `/learning-statistics/${userId}`
        );
        return responseData(response);
    },

    logDeckStudy: async (deckId: string, duration: number): Promise<void> => {
        await axiosInstance.post(`/learning-statistics/study-log`, { deckId, duration });
    },
};
