import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData, responseDataOr } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type {
    ScenarioDetailResponseDto,
    ScenarioRequestParams,
    ScenarioResponseDto,
    SimulationRequestDto,
    SimulationResponseDto,
    SimulationResultDetailResponseDto,
    SimulationResultResponseDto,
    SimulationScoreResponseDto,
} from '../types/simulation.types';

const EMPTY_SCENARIO_LIST: ScenarioResponseDto[] = [];
const EMPTY_SIMULATION_HISTORY: SimulationResultResponseDto[] = [];
const EMPTY_SIMULATION_SCORE: SimulationScoreResponseDto = {
    completeSimulCount: 0,
    evaluationDto: [],
};

export const simulationApi = {
    getScenarios: async (params?: ScenarioRequestParams): Promise<ScenarioResponseDto[]> => {
        const response = await axiosInstance.get<ResponseDto<ScenarioResponseDto[]>>(
            '/simulations/scenarios',
            { params }
        );
        return responseDataOr(response, EMPTY_SCENARIO_LIST);
    },

    getScenarioDetail: async (scenarioId: string): Promise<ScenarioDetailResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<ScenarioDetailResponseDto>>(
            `/simulations/scenarios/${scenarioId}`
        );
        return responseData(response);
    },

    submitSimulation: async (data: SimulationRequestDto): Promise<SimulationResponseDto> => {
        const response = await axiosInstance.post<ResponseDto<SimulationResponseDto>>(
            '/simulations/attempts',
            data
        );
        return responseData(response);
    },

    getSimulationHistory: async (userId: string): Promise<SimulationResultResponseDto[]> => {
        const response = await axiosInstance.get<ResponseDto<SimulationResultResponseDto[]>>(
            `/simulations/attempts/result/${userId}`
        );
        return responseDataOr(response, EMPTY_SIMULATION_HISTORY);
    },

    getSimulationDetail: async (
        simulAttemptId: string
    ): Promise<SimulationResultDetailResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<SimulationResultDetailResponseDto>>(
            `/simulations/attempts/${simulAttemptId}/result`
        );
        return responseData(response);
    },

    getSimulationScores: async (userId: string): Promise<SimulationScoreResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<SimulationScoreResponseDto>>(
            `/simulations/scores/${userId}`
        );
        return responseDataOr(response, EMPTY_SIMULATION_SCORE);
    },
};
