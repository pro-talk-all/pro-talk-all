import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData, responseDataOr } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type { PolicyEntity } from '@/features/companySetting';
import { formatLocalDateTime } from '@/shared/lib/date';
import type {
    CompanyOjtProgressListResponseDto,
    UserOjtCertificationResponseDto,
    UserOjtProgressListResponseDto,
} from '../types/ojt.types';

const EMPTY_COMPANY_OJT_PROGRESS: CompanyOjtProgressListResponseDto = { progressList: [] };
const EMPTY_USER_OJT_PROGRESS: UserOjtProgressListResponseDto = { progressList: [] };
const EMPTY_USER_CERTIFICATIONS: UserOjtCertificationResponseDto = { certifications: [] };

export const ojtApi = {
    getCompanyOjtProgressList: async (): Promise<CompanyOjtProgressListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<CompanyOjtProgressListResponseDto>>(
            '/ojt/progress'
        );
        return responseDataOr(response, EMPTY_COMPANY_OJT_PROGRESS);
    },

    getUserOjtProgress: async (userId: string): Promise<UserOjtProgressListResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<UserOjtProgressListResponseDto>>(
            `/ojt/progress/${userId}`
        );
        return responseDataOr(response, EMPTY_USER_OJT_PROGRESS);
    },

    getUserCertifications: async (userId: string): Promise<UserOjtCertificationResponseDto> => {
        const response = await axiosInstance.get<ResponseDto<UserOjtCertificationResponseDto>>(
            `/ojt/certification/${userId}`
        );
        return responseDataOr(response, EMPTY_USER_CERTIFICATIONS);
    },

    issueCertification: async (params: {
        userId: string;
        policyId: string;
        finalScore: number;
    }): Promise<void> => {
        await axiosInstance.post(`/ojt/certification/${params.userId}`, {
            policyId: params.policyId,
            finalScore: Math.round(params.finalScore),
            issuedAt: formatLocalDateTime(new Date()),
        });
    },

    getCompanyOjtPolicyById: async (policyId: string): Promise<PolicyEntity> => {
        const response = await axiosInstance.get<ResponseDto<PolicyEntity>>(
            `/ojt/policy/${policyId}`
        );
        return responseData(response);
    },
};
