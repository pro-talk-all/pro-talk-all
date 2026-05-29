import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type { StudyWordListResponseDto } from '../types/vocabulary.types';

export const wordApi = {
    getStudyWords: async (subscriptionId: string): Promise<StudyWordListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<StudyWordListResponseDto>>(
            `/vocab/my/decks/${subscriptionId}/words`
        );
        return responseData(response);
    },
};
