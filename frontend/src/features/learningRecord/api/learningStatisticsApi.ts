import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// ============================================
// Type Definitions
// ============================================

export interface LearningStatisticsResponseDto {
    scoreComprehension: number; // 이해력
    scoreAccuracy: number; // 정확도
    scoreEtiquette: number; // 공적 매너
    scoreExpression: number; // 표현력
    scoreClarity: number; // 명확도
    totalVocabCount: number; // 학습한 단어 수
    totalSimulCount: number; // 완료한 시뮬레이션 수
}

// ============================================
// API Functions
// ============================================

export const learningStatisticsApi = {
    // Get learning statistics for a user
    getLearningStatistics: async (userId: string) => {
        const response = await axiosInstance.get<ResponseDto<LearningStatisticsResponseDto>>(
            `/learning-statistics/${userId}`
        );
        return response.data.data;
    },
};
