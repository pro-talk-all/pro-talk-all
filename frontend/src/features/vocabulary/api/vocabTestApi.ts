import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type {
    VocabTestRequestDto,
    VocabTestResponseDto,
    VocabTestSubmitResponseDto,
} from '../types/vocabularyTest.types';

export const vocabTestApi = {
    getTestQuestions: async (deckId: string): Promise<VocabTestResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<VocabTestResponseDto>>(
            `/vocab/decks/${deckId}/test`
        );
        return responseData(response);
    },

    submitTestResult: async (
        deckId: string,
        result: VocabTestRequestDto
    ): Promise<VocabTestSubmitResponseDto> => {
        const response = await axiosInstance.post<ResponseDto<VocabTestSubmitResponseDto>>(
            `/vocab/decks/${deckId}/test`,
            result
        );
        return responseData(response);
    },
};
