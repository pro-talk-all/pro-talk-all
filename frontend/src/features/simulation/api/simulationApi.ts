import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// ============================================
// 타입 정의
// ============================================

export interface SimulationResultResponseDto {
    simulAttemptId: string; // UUID
    title: string;
    score: number;
    createdAt: string; // LocalDateTime string
}

export interface ScenarioResponseDto {
    scenarioId: string; // UUID
    title: string;
    description: string;
    category: string; // BOSS, PROFESSOR, etc.
    score: number; // Best score for this scenario
}

export interface ScenarioDetailResponseDto {
    scenarioId: string;
    title: string;
    description: string;
    category: string;
    channel: string; // MAIL, CHAT, CALL
    difficulty: string; // EASY, MEDIUM, HARD
    recipientRole: string;
    recipientEmail: string;
    ccEmail?: string;
    bccEmail?: string;
    attachmentTitle?: string;
    simulQuestion: string;
    correctAnswer: string;
    requirements?: string[];
    instruction?: string[];
}

export interface SimulationRequestDto {
    scenarioId: string; // UUID
    userSubject: string;
    userRecipients?: string[];
    userCc?: string[];
    userBcc?: string[];
    recipientRole?: string;
    attachmentTitle?: string;
    simulQuestion?: string;
    inputContent: string;
    studiedAt?: string; // ISO datetime
    studyDuration?: number; // seconds
}

export interface SimulationResponseDto {
    simulAttemptId: string; // UUID
    userSubject: string;
    senderName: string;
    recipient: string;
    recipientEmail: string;
    createdAt: string;
    content: string; // AI reply content
    improvementList: string[];
    score: number;
}

export interface SimulationResultDetailResponseDto {
    simulAttemptId: string;
    userSubject: string;
    score: number;
    recipientRole: string;
    senderEmail: string;
    description: string;
    inputContent: string;
    userCc?: string;
    userBcc?: string;
    attachmentTitle?: string;
    requirements: string[];
    feedbackReasons: string[];
}

export interface ScenarioRequestParams {
    category?: string;
    channel?: string;
    difficulty?: string;
}

// ============================================
// API
// ============================================

export const simulationApi = {
    // Get list of scenarios with optional filters
    getScenarios: async (params?: ScenarioRequestParams) => {
        const response = await axiosInstance.get<ResponseDto<ScenarioResponseDto[]>>('/simulations/scenarios', {
            params,
        });
        return response.data.data ?? [];
    },

    // Get scenario detail by ID
    getScenarioDetail: async (scenarioId: string) => {
        const response = await axiosInstance.get<ResponseDto<ScenarioDetailResponseDto>>(`/simulations/scenarios/${scenarioId}`);
        return response.data.data;
    },

    // Submit simulation attempt
    submitSimulation: async (data: SimulationRequestDto) => {
        const response = await axiosInstance.post<ResponseDto<SimulationResponseDto>>('/simulations/attempts', data);
        return response.data.data;
    },

    // Get user's simulation history
    getSimulationHistory: async (userId: string) => {
        const response = await axiosInstance.get<ResponseDto<SimulationResultResponseDto[]>>(`/simulations/attempts/result/${userId}`);
        return response.data.data ?? [];
    },

    // Get detailed result of a specific simulation attempt
    getSimulationDetail: async (simulAttemptId: string) => {
        const response = await axiosInstance.get<ResponseDto<SimulationResultDetailResponseDto>>(`/simulations/attempts/${simulAttemptId}/result`);
        return response.data.data;
    }
};

