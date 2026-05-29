import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseDataOr } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type {
    PolicyListResponseDto,
    PolicyRegisterRequestDto,
} from '../types/policy.types';

const EMPTY_POLICY_LIST: PolicyListResponseDto = { companyId: '', policies: [] };

export const policyApi = {
    getPolicies: async (): Promise<PolicyListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<PolicyListResponseDto>>(
            '/ojt/policy'
        );
        return responseDataOr(response, EMPTY_POLICY_LIST);
    },

    registerPolicy: async (data: PolicyRegisterRequestDto): Promise<void> => {
        await axiosInstance.post('/ojt/policy', data);
    },

    getCultureFit: async (): Promise<string> => {
        const response = await axiosInstance.get<ResponseDto<string>>('/companies/culture-fit');
        return responseDataOr(response, '');
    },

    updateCultureFit: async (cultureFit: string): Promise<void> => {
        await axiosInstance.patch('/companies/culture-fit', cultureFit, {
            headers: { 'Content-Type': 'text/plain' },
        });
    },
};
